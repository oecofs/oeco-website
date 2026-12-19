import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ThreadStitch } from '@/components/ThreadStitch';
import { section, h2, primaryBtn, card, FaqList } from '@/components/PageBlocks';

// Calculadora "CPF ou sociedade no Simples" para advogados, regras de 2027 (pesquisa de 18/12/2026).
// Revisar estes valores quando saírem os oficiais de 2027 (salário mínimo, teto do INSS e tabela do IR).
const SALARIO_MINIMO = 1621; // vigente em 2026; o de 2027 ainda não foi publicado
const TETO_INSS = 8475.55; // 2026
const DESCONTO_SIMPLIFICADO = 607.2; // mensal, substitui as deduções legais
// CBS de referência de 10,5% (Resolução do Senado 61/2026) menos 0,1 ponto em 2027 = 10,4%, mais o IBS de 0,1%.
// Advocacia tem redução de 30% (LC 214/2025, profissões intelectuais): 10,5% x 0,7.
const CBS = 0.104 * 0.7;
const IBS = 0.001 * 0.7;
// Simples Nacional, Anexo IV (advocacia): até, alíquota, parcela a deduzir (por ano).
const ANEXO_IV: [number, number, number][] = [
  [180000, 0.045, 0],
  [360000, 0.09, 8100],
  [720000, 0.102, 12420],
  [1800000, 0.14, 39780],
  [3600000, 0.22, 183780],
  [4800000, 0.33, 828000],
];

type Inputs = {
  faturamento: number;
  issFixo: boolean;
  issAliquota: number; // em %
  issValorFixo: number;
  despesas: number;
  proLabore: number;
  inssPf: 'simplificado' | 'normal';
  custoSociedade: number;
};

const tabelaIr = (base: number) => {
  if (base <= 2428.8) return 0;
  if (base <= 2826.65) return base * 0.075 - 182.16;
  if (base <= 3751.05) return base * 0.15 - 394.16;
  if (base <= 4664.68) return base * 0.225 - 675.49;
  return base * 0.275 - 908.73;
};

// IR do mês com a redução da Lei 15.270/2025: zera até R$ 5 mil e diminui até R$ 7.350.
// Usa o que for menor: deduções legais (livro-caixa e INSS) ou o desconto simplificado, que substitui todas elas.
const irMensal = (rendimento: number, deducoesLegais: number) => {
  const imposto = Math.min(tabelaIr(rendimento - deducoesLegais), tabelaIr(rendimento - DESCONTO_SIMPLIFICADO));
  const reducao = rendimento <= 5000 ? 312.89 : rendimento <= 7350 ? 978.62 - 0.133145 * rendimento : 0;
  return Math.max(0, imposto - Math.max(0, reducao));
};

const simularPf = (i: Inputs) => {
  const f = i.faturamento;
  const cbsIbs = f * (CBS + IBS);
  const iss = i.issFixo ? i.issValorFixo : f * (i.issAliquota / 100);
  const inss = i.inssPf === 'simplificado' ? 0.11 * SALARIO_MINIMO : 0.2 * Math.min(Math.max(i.proLabore, SALARIO_MINIMO), TETO_INSS);
  // No livro-caixa entram as despesas do escritório e os tributos da atividade.
  const livroCaixa = i.despesas + iss + cbsIbs;
  const ir = irMensal(f, livroCaixa + inss);
  const linhas: [string, number][] = [
    ['CBS e IBS (7,35%)', cbsIbs],
    [i.issFixo ? 'ISS fixo' : `ISS (${i.issAliquota}%)`, iss],
    [i.inssPf === 'simplificado' ? 'INSS (11% do salário mínimo)' : 'INSS (20%)', inss],
    ['IR no carnê-leão', ir],
  ];
  return { linhas, total: cbsIbs + iss + inss + ir };
};

const simularSimples = (i: Inputs) => {
  const rbt12 = i.faturamento * 12;
  const faixa = ANEXO_IV.find(([ate]) => rbt12 <= ate);
  if (!faixa) return null;
  const [, aliquota, deduzir] = faixa;
  const efetiva = rbt12 > 0 ? (rbt12 * aliquota - deduzir) / rbt12 : aliquota;
  const das = i.faturamento * efetiva;
  const inssSocio = 0.11 * Math.min(i.proLabore, TETO_INSS);
  const cpp = 0.2 * i.proLabore;
  const irProLabore = irMensal(i.proLabore, inssSocio);
  const linhas: [string, number][] = [
    [`DAS (${(efetiva * 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%)`, das],
    ['INSS do sócio (11% do pró-labore)', inssSocio],
    ['INSS da sociedade (20%, fora do DAS)', cpp],
    ['IR sobre o pró-labore', irProLabore],
    ['Contador e taxas da sociedade', i.custoSociedade],
  ];
  return { linhas, total: das + inssSocio + cpp + irProLabore + i.custoSociedade };
};

// Primeiro faturamento, com os mesmos dados, em que a sociedade sai mais em conta.
const pontoDeVirada = (i: Inputs) => {
  for (let f = 1000; f <= 400000; f += 100) {
    const pf = simularPf({ ...i, faturamento: f }).total;
    const sn = simularSimples({ ...i, faturamento: f });
    if (sn && sn.total < pf) return f;
  }
  return null;
};

const brl = (n: number, casas = 2) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: casas, maximumFractionDigits: casas });

const campo = 'w-full min-h-12 rounded-xl border border-[#D8D1C4] bg-white px-4 text-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#1E3A2B]';

const Dinheiro: React.FC<{ label: string; ajuda?: string; value: number; onChange: (n: number) => void }> = ({ label, ajuda, value, onChange }) => (
  <label className="block">
    <span className="text-[#1C1917] font-medium">{label}</span>
    {ajuda && <span className="block text-sm text-[#5F5850] mt-1">{ajuda}</span>}
    <div className="relative mt-2">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F5850]">R$</span>
      <input type="number" inputMode="decimal" min={0} step={100} value={value || ''} onChange={(e) => onChange(Math.max(0, +e.target.value))} className={`${campo} pl-12`} />
    </div>
  </label>
);

const Opcao: React.FC<{ ativo: boolean; onClick: () => void; children: React.ReactNode }> = ({ ativo, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={ativo}
    className={`min-h-12 flex-1 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
      ativo ? 'border-[#1E3A2B] bg-[#1E3A2B] text-[#F9F7F2]' : 'border-[#D8D1C4] bg-white text-[#1C1917] hover:border-[#1E3A2B]'
    }`}
  >
    {children}
  </button>
);

const Resultado: React.FC<{ titulo: string; linhas: [string, number][]; total: number; sobra: number; destaque: boolean }> = ({ titulo, linhas, total, sobra, destaque }) => (
  <div className={`rounded-2xl p-6 ${destaque ? 'bg-[#1E3A2B] text-[#F9F7F2]' : 'bg-[#F4F1EA] text-[#1C1917]'}`}>
    {destaque && <span className="inline-block mb-3 rounded-full border border-[#D9BE85] text-[#D9BE85] text-xs font-semibold uppercase tracking-wider px-3 py-1">Menor custo</span>}
    <h3 className="font-serif text-2xl">{titulo}</h3>
    <dl className={`mt-4 space-y-2 text-sm ${destaque ? 'text-[#E8E2D6]' : 'text-[#4A443E]'}`}>
      {linhas.map(([nome, valor]) => (
        <div key={nome} className="flex justify-between gap-4">
          <dt>{nome}</dt>
          <dd className="font-semibold whitespace-nowrap">{brl(valor)}</dd>
        </div>
      ))}
    </dl>
    <div className={`mt-4 pt-4 border-t ${destaque ? 'border-[#D9BE85]/40' : 'border-[#D8D1C4]'}`}>
      <p className="text-sm">Impostos e custos no mês</p>
      <p className="font-serif text-4xl mt-1">{brl(total)}</p>
      <p className={`text-sm mt-3 ${destaque ? 'text-[#E8E2D6]' : 'text-[#4A443E]'}`}>
        Sobra depois das despesas: <strong>{brl(sobra)}</strong>
      </p>
    </div>
  </div>
);

const Calculadora: React.FC = () => {
  const [i, setI] = useState<Inputs>({
    faturamento: 10000,
    issFixo: false,
    issAliquota: 5,
    issValorFixo: 100,
    despesas: 0,
    proLabore: SALARIO_MINIMO,
    inssPf: 'simplificado',
    custoSociedade: 400,
  });
  const set = <K extends keyof Inputs>(k: K, v: Inputs[K]) => setI((atual) => ({ ...atual, [k]: v }));

  const pf = simularPf(i);
  const sn = simularSimples(i);
  const virada = pontoDeVirada(i);
  const sociedadeMelhor = !!sn && sn.total < pf.total;
  const diferenca = sn ? Math.abs(pf.total - sn.total) : 0;

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className={`${card} lg:col-span-5 p-6 sm:p-8 space-y-7`}>
        <Dinheiro label="Quanto você recebe de honorários por mês?" ajuda="Uma média dos últimos meses." value={i.faturamento} onChange={(n) => set('faturamento', n)} />

        <div>
          <span className="text-[#1C1917] font-medium">Como o seu município cobra o ISS de advogado autônomo?</span>
          <div className="flex gap-2 mt-2">
            <Opcao ativo={!i.issFixo} onClick={() => set('issFixo', false)}>Percentual</Opcao>
            <Opcao ativo={i.issFixo} onClick={() => set('issFixo', true)}>Valor fixo</Opcao>
          </div>
          {i.issFixo ? (
            <div className="mt-4">
              <Dinheiro label="ISS fixo por mês" ajuda="Se a prefeitura cobra por ano, divida por 12." value={i.issValorFixo} onChange={(n) => set('issValorFixo', n)} />
            </div>
          ) : (
            <label className="block mt-4">
              <span className="text-sm text-[#5F5850]">Alíquota do ISS: {i.issAliquota}%</span>
              <input type="range" min={2} max={5} step={0.5} value={i.issAliquota} onChange={(e) => set('issAliquota', +e.target.value)} className="w-full accent-[#1E3A2B] h-11 cursor-pointer" />
            </label>
          )}
        </div>

        <Dinheiro label="Despesas do escritório por mês" ajuda="Aluguel, energia, internet, sistemas. No CPF, elas reduzem o IR pelo livro-caixa." value={i.despesas} onChange={(n) => set('despesas', n)} />

        <Dinheiro label="Pró-labore que você tiraria na sociedade" ajuda={`O mínimo é um salário mínimo (${brl(SALARIO_MINIMO)}).`} value={i.proLabore} onChange={(n) => set('proLabore', n)} />

        <div>
          <span className="text-[#1C1917] font-medium">Como você recolhe o INSS hoje, no CPF?</span>
          <div className="flex gap-2 mt-2">
            <Opcao ativo={i.inssPf === 'simplificado'} onClick={() => set('inssPf', 'simplificado')}>11% do mínimo</Opcao>
            <Opcao ativo={i.inssPf === 'normal'} onClick={() => set('inssPf', 'normal')}>20% do pró-labore</Opcao>
          </div>
          <p className="text-sm text-[#5F5850] mt-2">Para comparar a mesma aposentadoria, use 20%: o plano de 11% não dá aposentadoria por tempo de contribuição.</p>
        </div>

        <Dinheiro label="Quanto custa manter a sociedade por mês?" ajuda="Contador e taxas. Peça o valor ao seu contador." value={i.custoSociedade} onChange={(n) => set('custoSociedade', n)} />
      </div>

      <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4" aria-live="polite">
        {sn ? (
          <>
            <div className={`${card} p-6 sm:p-8`}>
              <p className="text-sm font-medium text-[#4A443E]">Com os números que você colocou</p>
              <p className="font-serif text-3xl sm:text-4xl text-[#1C1917] mt-2 leading-tight">
                {diferenca < 1 ? (
                  'Os dois caminhos custam praticamente o mesmo.'
                ) : (
                  <>
                    {sociedadeMelhor ? 'A sociedade no Simples' : 'Ficar no CPF'} custa <span className="italic text-[#1E3A2B]">{brl(diferenca, 0)} a menos</span> por mês
                  </>
                )}
              </p>
              <p className="text-[#4A443E] mt-3">
                {virada
                  ? `Mantendo os outros dados, a sociedade passa a sair mais em conta a partir de cerca de ${brl(virada, 0)} por mês de honorários.`
                  : 'Mantendo os outros dados, a sociedade não fica mais em conta em nenhuma faixa de honorários.'}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              <Resultado titulo="No CPF" linhas={pf.linhas} total={pf.total} sobra={i.faturamento - i.despesas - pf.total} destaque={!sociedadeMelhor && diferenca >= 1} />
              <Resultado titulo="Sociedade no Simples" linhas={sn.linhas} total={sn.total} sobra={i.faturamento - i.despesas - sn.total} destaque={sociedadeMelhor && diferenca >= 1} />
            </div>
          </>
        ) : (
          <div className={`${card} p-8`}>
            <p className="font-serif text-2xl text-[#1C1917]">Acima de R$ 400 mil por mês, o faturamento passa do limite do Simples Nacional.</p>
            <p className="text-[#4A443E] mt-3">Nesse caso, a comparação é com o Lucro Presumido ou o Lucro Real, e precisa ser feita com o seu contador.</p>
          </div>
        )}
        <p className="text-sm text-[#5F5850]">Simulação com as regras conhecidas em dezembro de 2026. Não substitui a análise do seu contador.</p>
      </div>
    </div>
  );
};

// Acesso pago (R$ 9,99) pelo Mercado Pago. Quem confirma o pagamento é o programa "calculadora-acesso" no Supabase.
const API = 'https://snedfkllvhpzmawacskl.supabase.co/functions/v1/calculadora-acesso';
const CHAVE = 'oeco_calc_acesso';
// shortcut: a liberação fica guardada só no navegador; quem mexe no código consegue abrir. Aceitável para R$ 9,99.

const chamar = async (corpo: object) => {
  const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
  return r.json();
};

const Acesso: React.FC = () => {
  const [liberado, setLiberado] = useState(() => localStorage.getItem(CHAVE) === '1');
  const [email, setEmail] = useState('');
  const [jaPaguei, setJaPaguei] = useState(false);
  const [codigoEnviado, setCodigoEnviado] = useState(false);
  const [codigo, setCodigo] = useState('');
  const [aguarde, setAguarde] = useState(false);
  const [aviso, setAviso] = useState('');
  // Cupom: pode vir no link (?cupom=CODIGO). Quem confere e define o preço é o servidor.
  const [cupom, setCupom] = useState(() => new URLSearchParams(window.location.search).get('cupom')?.toUpperCase() ?? '');
  const [abrirCupom, setAbrirCupom] = useState(() => !!new URLSearchParams(window.location.search).get('cupom'));
  const [aplicado, setAplicado] = useState<{ codigo: string; preco: number } | null>(null);
  const [avisoCupom, setAvisoCupom] = useState('');

  const aplicarCupom = async (codigo: string) => {
    if (!codigo.trim()) return;
    setAvisoCupom('');
    try {
      const r = await chamar({ acao: 'cupom', cupom: codigo });
      if (r.valido) setAplicado({ codigo: r.codigo, preco: r.preco });
      else { setAplicado(null); setAvisoCupom('Cupom inválido ou vencido.'); }
    } catch {
      setAvisoCupom('Não conseguimos conferir o cupom agora. Tente de novo.');
    }
  };

  // Cupom que veio no link já é conferido ao abrir a página.
  useEffect(() => {
    if (cupom) aplicarCupom(cupom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const liberar = () => {
    localStorage.setItem(CHAVE, '1');
    setLiberado(true);
  };

  // Volta do Mercado Pago: ele devolve a pessoa com ?external_reference=...&status=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const ref = q.get('external_reference');
    if (!ref) return;
    window.history.replaceState(null, '', window.location.pathname);
    setAguarde(true);
    chamar({ acao: 'confirmar', ref })
      .then((r) => {
        if (r.ok) liberar();
        else setAviso('O pagamento ainda não foi aprovado. Pix costuma cair em segundos: quando aparecer como pago, use "Já paguei" com o seu e-mail.');
      })
      .catch(() => setAviso('Não conseguimos confirmar agora. Tente "Já paguei" em alguns instantes.'))
      .finally(() => setAguarde(false));
  }, []);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setAguarde(true);
    setAviso('');
    try {
      if (jaPaguei && codigoEnviado) {
        const r = await chamar({ acao: 'codigo', email, codigo });
        if (r.ok) liberar();
        else setAviso('Código incorreto ou vencido. Confira o e-mail ou peça um novo código.');
      } else if (jaPaguei) {
        const r = await chamar({ acao: 'ja_paguei', email });
        if (r.enviado) setCodigoEnviado(true);
        else setAviso('Não conseguimos enviar o código agora. Tente de novo em alguns instantes.');
      } else {
        const r = await chamar({ acao: 'comprar', email, ...(aplicado ? { cupom: aplicado.codigo } : {}) });
        // cupom de 100%: o servidor manda o código para o e-mail, e a pessoa digita aqui
        if (r.enviado) { setJaPaguei(true); setCodigoEnviado(true); }
        else if (r.url) window.location.href = r.url;
        else if (r.erro === 'cupom inválido') { setAplicado(null); setAviso('Esse cupom não vale mais. Tire o cupom ou tente outro.'); }
        else setAviso('Não conseguimos abrir o pagamento agora. Tente de novo em alguns instantes.');
      }
    } catch {
      setAviso('Não conseguimos falar com o servidor. Confira a internet e tente de novo.');
    } finally {
      setAguarde(false);
    }
  };

  if (liberado) return <Calculadora />;

  return (
    <div className="relative">
      {/* a prévia: a calculadora de verdade, embaçada e sem resposta ao toque */}
      <div inert aria-hidden className="max-h-[640px] overflow-hidden blur-[3px] select-none pointer-events-none">
        <Calculadora />
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-4 bg-gradient-to-b from-transparent via-[#F9F7F2]/40 to-[#F9F7F2]">
        <form onSubmit={enviar} className={`${card} w-full max-w-md p-6 sm:p-10 text-center shadow-[0_24px_60px_-32px_rgba(28,25,23,0.45)]`}>
          <h2 className="font-serif text-3xl text-[#1C1917]">{jaPaguei ? 'Liberar de novo' : 'Libere a calculadora'}</h2>
          <p className="text-[#4A443E] mt-3 leading-relaxed">
            {jaPaguei
              ? codigoEnviado
                ? `Se houver uma compra com ${email}, enviamos um código de 6 números. Ele vale por 5 minutos.`
                : 'Digite o e-mail que você usou na compra. Enviamos um código para ele.'
              : aplicado?.preco === 0
                ? 'Compare o CPF e a sociedade com os seus números. Com o cupom, o acesso é grátis: enviamos um código para o seu e-mail.'
                : 'Compare o CPF e a sociedade com os seus números. Pagamento único por Pix ou cartão, acesso na hora.'}
          </p>
          {!jaPaguei && (
            aplicado ? (
              <p className="mt-6">
                <span className="text-lg text-[#5F5850] line-through mr-3">R$ 9,99</span>
                <span className="font-serif text-4xl text-[#1C1917]">{aplicado.preco > 0 ? brl(aplicado.preco) : 'Grátis'}</span>
                <span className="block text-sm font-medium text-[#1E3A2B] mt-1">com o cupom {aplicado.codigo}</span>
              </p>
            ) : (
              <p className="font-serif text-4xl text-[#1C1917] mt-6">R$ 9,99</p>
            )
          )}
          {jaPaguei && codigoEnviado ? (
            <label className="block text-left mt-6">
              <span className="block text-sm font-medium text-[#1C1917] mb-1.5">Código</span>
              <input required inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} value={codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, ''))} className={`${campo} text-center tracking-[0.4em]`} />
            </label>
          ) : (
            <label className="block text-left mt-6">
              <span className="block text-sm font-medium text-[#1C1917] mb-1.5">Seu e-mail</span>
              <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={campo} />
            </label>
          )}
          {!jaPaguei && (abrirCupom ? (
            <div className="mt-4 text-left">
              <span className="block text-sm font-medium text-[#1C1917] mb-1.5">Cupom</span>
              <div className="flex gap-2">
                <input value={cupom} onChange={(e) => { setCupom(e.target.value.toUpperCase()); setAplicado(null); setAvisoCupom(''); }}  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); aplicarCupom(cupom); } }} autoCapitalize="characters" className={`${campo} flex-1 uppercase`} />
                <button type="button" onClick={() => aplicarCupom(cupom)} className="min-h-11 px-4 rounded-xl border border-[#1E3A2B] text-[#1E3A2B] font-medium cursor-pointer">Aplicar</button>
              </div>
              {avisoCupom && <p role="alert" className="text-sm font-medium text-[#8A3B2A] mt-2">{avisoCupom}</p>}
            </div>
          ) : (
            <button type="button" onClick={() => setAbrirCupom(true)} className="mt-2 min-h-11 text-sm font-medium text-[#1E3A2B] underline underline-offset-4 decoration-[#B89758] cursor-pointer">Tem cupom?</button>
          ))}
          <button type="submit" disabled={aguarde} className={`${primaryBtn} w-full mt-4 disabled:opacity-60`}>
            {aguarde ? 'Aguarde…' : jaPaguei ? (codigoEnviado ? 'Liberar meu acesso' : 'Enviar código') : aplicado ? (aplicado.preco > 0 ? `Liberar por ${brl(aplicado.preco)}` : 'Liberar grátis') : 'Liberar por R$ 9,99'}
          </button>
          {aviso && <p role="alert" className="text-sm font-medium text-[#8A3B2A] mt-4">{aviso}</p>}
          <button
            type="button"
            onClick={() => { setJaPaguei(!jaPaguei); setCodigoEnviado(false); setCodigo(''); setAviso(''); }}
            className="mt-4 min-h-11 text-sm font-medium text-[#1E3A2B] underline underline-offset-4 decoration-[#B89758] cursor-pointer"
          >
            {jaPaguei ? 'Ainda não comprei' : 'Já paguei'}
          </button>
        </form>
      </div>
    </div>
  );
};

const PREMISSAS = [
  'CBS de 10,4% em 2027 (referência de 10,5% fixada pela Resolução do Senado 61/2026, menos 0,1 ponto) e IBS de 0,1%, os dois com a redução de 30% da advocacia (LC 214/2025). Total: 7,35% sobre os honorários.',
  'Não consideramos créditos de CBS e IBS sobre as suas compras, que podem diminuir o valor no CPF.',
  'IR pela tabela mensal de 2026 com a redução da Lei 15.270/2025. A calculadora usa o que for menor: as deduções do livro-caixa (despesas, ISS, CBS e IBS) com o INSS, ou o desconto simplificado no lugar delas.',
  'Simples Nacional pelo Anexo IV, onde fica a advocacia, com o faturamento do mês repetido nos 12 meses. No Anexo IV, o INSS da sociedade é pago fora do DAS.',
  `Salário mínimo de ${brl(SALARIO_MINIMO)} e teto do INSS de ${brl(TETO_INSS)}, os valores de 2026. Os de 2027 ainda não foram publicados.`,
  'A distribuição de lucro da sociedade é isenta de IR até R$ 50 mil por mês, pela regra atual.',
];

const FAQ = [
  ['Quanto custa usar a calculadora?', 'R$ 9,99, pagamento único por Pix ou cartão, pelo Mercado Pago. O acesso fica liberado no aparelho em que você pagou. Em outro aparelho, toque em "Já paguei" e digite o mesmo e-mail da compra.'],
  ['Advogado vai precisar de CNPJ em 2027?', 'Quem atende como pessoa física e não é nanoempreendedor precisa se inscrever no CNPJ da pessoa física a partir de 1º de janeiro de 2027 para pagar CBS e IBS. Como a advocacia não pode ser MEI, o advogado não se enquadra como nanoempreendedor, nem faturando pouco.'],
  ['O CNPJ da pessoa física é abrir empresa?', 'Não. Você continua sendo pessoa física, com carnê-leão e declaração de IR. O CNPJ serve para identificar quem paga CBS e IBS.'],
  ['Advocacia tem desconto na CBS e no IBS?', 'Sim. A Lei Complementar 214/2025 reduz em 30% a alíquota para profissões intelectuais regulamentadas, entre elas a advocacia.'],
  ['Em qual anexo do Simples fica a sociedade de advogados?', 'No Anexo IV. A alíquota começa em 4,5% e o INSS patronal de 20% sobre o pró-labore é pago à parte, fora do DAS.'],
  ['Meu cliente é empresa. Isso muda a escolha?', 'Pode mudar. A empresa que contrata você pode aproveitar crédito da CBS e do IBS que você paga, e esse crédito é menor quando o serviço vem de uma sociedade no Simples. A calculadora não mede esse efeito: leve essa pergunta ao seu contador.'],
  ['Posso confiar no resultado para decidir?', 'Use o resultado como ponto de partida. A decisão depende também do seu município, das suas despesas, dos seus clientes e dos planos para o escritório. Leve a simulação ao seu contador antes de decidir.'],
];

export const CalculadoraAdvogadoPage: React.FC = () => (
  <div className="bg-[#F9F7F2] text-[#1C1917]">
    <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <p className="inline-flex items-center gap-3 font-serif italic text-base sm:text-xl text-[#1E3A2B]">
          <span aria-hidden className="h-px w-8 bg-[#B89758]" />
          Calculadora para advogados · 2027
          <span aria-hidden className="h-px w-8 bg-[#B89758]" />
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight leading-[1.02] mt-8">
          Advogado em 2027: CPF ou <span className="italic text-[#1E3A2B]">sociedade</span>?
        </h1>
        <p className="text-lg sm:text-xl text-[#4A443E] leading-relaxed mt-8 max-w-3xl mx-auto">
          A partir de 1º de janeiro, quem atende no CPF passa a pagar CBS e IBS. Coloque os seus números e veja quanto você pagaria como pessoa física e como sociedade no Simples Nacional, já contando o custo de manter a sociedade.
        </p>
      </div>
    </section>

    <section className={`${section} pt-0 md:pt-0`}>
      <div className="max-w-6xl mx-auto">
        <Acesso />
      </div>
    </section>

    <ThreadStitch kind="ltr" />

    <section className={section}>
      <div className="max-w-3xl mx-auto">
        <h2 className={h2}>As regras usadas na conta</h2>
        <ul className="mt-10 space-y-4 text-[#4A443E] leading-relaxed list-disc pl-5 marker:text-[#B89758]">
          {PREMISSAS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>

    <FaqList items={FAQ} />

    <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className={h2}>Depois do imposto, quanto sobra no seu escritório?</h2>
        <p className="text-lg text-[#4A443E] leading-relaxed mt-6">
          Leve esta simulação ao seu contador para decidir o caminho. Se quiser saber para onde vai o resto do dinheiro, o diagnóstico financeiro da OECO mostra isso com os seus números.
        </p>
        <div className="mt-10">
          <Link to="/diagnostico" className={primaryBtn}>
            Conhecer o diagnóstico
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);
