import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ThreadStitch } from '@/components/ThreadStitch';
import { section, h2, primaryBtn, card, FaqList } from '@/components/PageBlocks';

// Página de venda do diagnóstico pago (texto aprovado em 17/12/2026).

const PRICE = 'R$ 349';
// Quando o vídeo de apresentação for gravado, coloque aqui o link de incorporação (ex.: https://www.youtube.com/embed/...).
const VIDEO_URL = '';

const HEALTH: [string, 'ok' | 'atencao' | 'critico'][] = [
  ['Estrutura', 'atencao'],
  ['Contas a receber', 'critico'],
  ['Contas a pagar', 'atencao'],
  ['Fluxo de caixa', 'critico'],
  ['Conciliação bancária', 'critico'],
  ['Controles', 'atencao'],
  ['Dívidas', 'ok'],
  ['Pessoal × empresa', 'critico'],
  ['Notas fiscais', 'atencao'],
  ['Sistema', 'ok'],
];
const DOT = { ok: 'bg-[#4F7A5C]', atencao: 'bg-[#D9A441]', critico: 'bg-[#B5523B]' };

const GARGALOS = [
  ['Honorários vencidos há mais de 60 dias, sem cobrança', 'R$ 12.400'],
  ['Retirada dos sócios acima do resultado do mês', 'R$ 4.000/mês'],
  ['Custas adiantadas que não voltaram dos clientes', 'R$ 3.100'],
  ['Juros e multas por contas pagas com atraso', 'R$ 860/mês'],
  ['Notas emitidas em lote no fim do mês, sem conferência', 'Risco fiscal'],
];

const STEPS = [
  ['Você garante a sua vaga', 'Pagamento por Pix ou cartão.'],
  ['Responde 18 perguntas', 'Pela internet, em uns 10 minutos, quando quiser.'],
  ['Conversa de 60 minutos', 'Online. Entendemos a rotina do dinheiro na sua empresa e enviamos a lista de documentos para a análise.'],
  ['Entrega do laudo, em 20 minutos', 'Assim que os documentos chegam, marcamos a conversa para entregar o laudo e a proposta.'],
];

const FAQ = [
  ['Por que o diagnóstico é pago?', 'Porque é um trabalho de verdade: duas conversas, a análise dos seus documentos e um laudo escrito para a sua empresa.'],
  ['Preciso contratar a OECO depois?', `Não. O laudo é seu e você usa como quiser. Se contratar a OECO em até 15 dias, os ${PRICE} são abatidos da primeira mensalidade ou da implantação, como você preferir.`],
  ['Quais documentos vou precisar enviar?', 'Extratos bancários dos últimos meses, contas a pagar e a receber, notas fiscais emitidas e o que mais existir. Você recebe a lista completa depois da primeira conversa.'],
  ['Meus dados ficam seguros?', 'Sim. Eles são usados só para o diagnóstico, tratados conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018) e protegidos por cláusula de confidencialidade.'],
  ['Atendem empresas que não são de advocacia?', 'Sim. Atendemos também empresas de serviços, clínicas e comércio.'],
  ['Quanto tempo leva do pagamento ao laudo?', 'Depende de quando os documentos chegam. A conversa de entrega é marcada assim que eles estão completos.'],
];

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

const Cta: React.FC = () => (
  <Link to="/diagnostico/comecar" className={primaryBtn}>
    Quero meu diagnóstico
    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
  </Link>
);

// O custo do tempo do dono: uma estimativa simples, sem promessa de ganho.
const CustoDoTempo: React.FC = () => {
  const [hours, setHours] = useState(6);
  const [hourValue, setHourValue] = useState(300);
  const monthly = Math.round(hours * hourValue * 4.33);
  const slider = 'w-full accent-[#1E3A2B] h-11 cursor-pointer';
  return (
    <div className={`${card} p-6 sm:p-10 grid md:grid-cols-2 gap-10 items-center`}>
      <div className="space-y-8">
        <label className="block">
          <span className="text-[#1C1917] font-medium">Quantas horas por semana você gasta com contas, notas e cobranças?</span>
          <span className="block font-serif text-3xl text-[#1E3A2B] mt-2">{hours} h</span>
          <input type="range" min={1} max={20} value={hours} onChange={(e) => setHours(+e.target.value)} className={slider} />
        </label>
        <label className="block">
          <span className="text-[#1C1917] font-medium">Quanto vale uma hora do seu trabalho?</span>
          <span className="block font-serif text-3xl text-[#1E3A2B] mt-2">{brl(hourValue)}</span>
          <input type="range" min={100} max={1500} step={50} value={hourValue} onChange={(e) => setHourValue(+e.target.value)} className={slider} />
        </label>
      </div>
      <div className="rounded-2xl bg-[#1E3A2B] text-[#F9F7F2] p-8" aria-live="polite">
        <p className="text-sm text-[#E8E2D6]">O seu tempo no financeiro custa cerca de</p>
        <p className="font-serif text-5xl sm:text-6xl mt-2">{brl(monthly)}</p>
        <p className="text-sm text-[#E8E2D6] mt-1">por mês</p>
        <p className="text-[#E8E2D6] mt-6 leading-relaxed">
          Sem contar o que escapa sem ninguém ver: honorário não cobrado, juros, taxas e custas que não voltaram.
        </p>
      </div>
    </div>
  );
};

// Laudo de uma empresa fictícia, para mostrar o que a pessoa recebe.
const LaudoExemplo: React.FC = () => (
  <div className="rounded-[2rem] bg-[#F9F7F2] border border-[#E5E0D8] shadow-[0_24px_60px_-32px_rgba(28,25,23,0.35)] p-6 sm:p-10">
    <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917]">Laudo financeiro</p>
        <p className="text-sm font-medium text-[#4A443E] mt-1">Escritório de advocacia fictício</p>
      </div>
      <span className="rounded-full border border-[#B89758] text-[#8A6D35] text-xs font-semibold uppercase tracking-wider px-3 py-1">Exemplo</span>
    </div>

    <div className="grid lg:grid-cols-2 gap-10 mt-8">
      <div className="space-y-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5850]">1 · Perfil do gestor</p>
          <p className="font-serif text-3xl text-[#1C1917] mt-2">Tático</p>
          <p className="text-[#4A443E] mt-2 leading-relaxed">Sabe que há problemas, mas não tem tempo para resolvê-los. Decide olhando o saldo do banco.</p>
          <div className="mt-4 flex gap-1.5" aria-label="Segundo de quatro níveis">
            {['Operador', 'Tático', 'Estratégico', 'Decisor'].map((p) => (
              <span key={p} className={`h-1.5 flex-1 rounded-full ${p === 'Tático' ? 'bg-[#1E3A2B]' : 'bg-[#E5E0D8]'}`} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5850]">2 · Mapa de saúde financeira</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {HEALTH.map(([area, s]) => (
              <li key={area} className="flex items-center gap-2.5 text-sm text-[#1C1917]">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[s]}`} aria-hidden />
                {area}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#4A443E]">
            {([['ok', 'Em ordem'], ['atencao', 'Atenção'], ['critico', 'Risco']] as const).map(([s, label]) => (
              <li key={s} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${DOT[s]}`} aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5850]">3 · Os 5 maiores gargalos</p>
          <ol className="mt-4 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
            {GARGALOS.map(([g, v], i) => (
              <li key={g} className="flex items-baseline gap-4 py-3">
                <span className="font-serif text-[#B89758]">{i + 1}</span>
                <span className="flex-1 text-sm text-[#1C1917]">{g}</span>
                <span className="text-sm font-semibold text-[#1C1917] whitespace-nowrap">{v}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5850]">4 · O caminho recomendado</p>
          <p className="text-[#4A443E] mt-2 leading-relaxed">
            Primeiro, separar o dinheiro pessoal do escritório e cobrar os honorários parados. Depois, a rotina de BPO Financeiro com relatório mensal. A proposta vem junto, feita para este caso.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const DiagnosticoPage: React.FC = () => (
  <div className="bg-[#F9F7F2] text-[#1C1917]">
    {/* 1. TOPO */}
    <section className="pt-36 pb-24 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
      <div className="max-w-4xl mx-auto text-center">
        <p className="inline-flex items-center gap-3 font-serif italic text-base sm:text-xl text-[#1E3A2B]">
          <span aria-hidden className="h-px w-8 bg-[#B89758]" />
          Diagnóstico financeiro
          <span aria-hidden className="h-px w-8 bg-[#B89758]" />
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight leading-[1.02] mt-8">
          Descubra onde o lucro da sua empresa <span className="italic text-[#1E3A2B]">escapa</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#4A443E] leading-relaxed mt-8 max-w-3xl mx-auto">
          Em duas conversas, a OECO analisa o financeiro da sua empresa e entrega um laudo com o seu perfil de gestor, a saúde de cada área e os 5 gargalos que mais custam dinheiro, com o impacto estimado em reais.
        </p>
        <p className="mt-10 font-serif text-4xl text-[#1C1917]">{PRICE}</p>
        <p className="text-sm font-medium text-[#4A443E] mt-1">abatidos se você contratar a OECO em até 15 dias</p>
        <div className="mt-8">
          <Cta />
        </div>
        <p className="text-sm font-medium text-[#4A443E] mt-6">18 perguntas pela internet · uma conversa de 60 min · a entrega em 20 min</p>
      </div>
    </section>

    {/* 2. VÍDEO: aparece só quando houver um link em VIDEO_URL */}
    {VIDEO_URL && (
      <section className={section}>
        <div className="max-w-4xl mx-auto aspect-video overflow-hidden rounded-[2rem] bg-[#ECE8E0]">
          <iframe src={VIDEO_URL} title="Como funciona o diagnóstico da OECO" className="w-full h-full" allowFullScreen />
        </div>
      </section>
    )}

    <ThreadStitch kind="ltr" />

    {/* 3. O CUSTO DE NÃO SABER */}
    <section className={section}>
      <div className="max-w-5xl mx-auto">
        <h2 className={`${h2} text-center mb-12`}>Quanto custa cuidar do financeiro sozinho?</h2>
        <CustoDoTempo />
        <p className="text-center text-sm font-medium text-[#4A443E] mt-6">Uma estimativa a partir das suas respostas, sem promessa de ganho.</p>
      </div>
    </section>

    <ThreadStitch kind="rtl" />

    {/* 4. O QUE VOCÊ RECEBE */}
    <section className={`${section} bg-[#F4F1EA]`}>
      <div className="max-w-6xl mx-auto">
        <h2 className={`${h2} text-center`}>O laudo do seu financeiro</h2>
        <p className="text-lg text-[#4A443E] text-center mt-6 max-w-2xl mx-auto">Este é um exemplo. O seu laudo é feito com as suas respostas e os seus documentos.</p>
        <div className="mt-12">
          <LaudoExemplo />
        </div>
      </div>
    </section>

    <ThreadStitch kind="ltr" />

    {/* 5. COMO FUNCIONA */}
    <section className={section}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <h2 className={h2}>Do pagamento ao laudo em 4 passos</h2>
        </div>
        <ol className="lg:col-span-7 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-6 py-8">
              <span className="font-serif text-3xl text-[#B89758] w-8 shrink-0">{i + 1}</span>
              <div>
                <h3 className="font-serif text-2xl text-[#1C1917]">{t}</h3>
                <p className="text-[#4A443E] mt-2 leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* 6. O VALOR VOLTA */}
    <section className={`${section} bg-[#F4F1EA]`}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className={h2}>Os {PRICE} voltam para você</h2>
        <p className="text-lg text-[#4A443E] leading-relaxed mt-6">
          Se você contratar a OECO em até 15 dias depois da entrega do laudo, o valor do diagnóstico é abatido da primeira mensalidade ou da implantação, como você preferir.
        </p>
      </div>
    </section>

    {/* 7. PARA QUEM É */}
    <section className={section}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        <div className={`${card} p-8 sm:p-10`}>
          <h2 className="font-serif text-3xl text-[#1C1917]">É para você se</h2>
          <ul className="mt-6 space-y-4 text-[#4A443E] leading-relaxed list-disc pl-5 marker:text-[#B89758]">
            <li>a empresa fatura, mas você não sabe quanto sobra;</li>
            <li>você cuida do financeiro nas horas vagas;</li>
            <li>quer decidir quanto cobrar e quanto retirar com números.</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-dashed border-[#D8D1C4] p-8 sm:p-10">
          <h2 className="font-serif text-3xl text-[#1C1917]">Ainda não é, se</h2>
          <p className="mt-6 text-[#4A443E] leading-relaxed">
            você está começando agora. Para esse caso, o OECO Start, por R$ 97 por mês, organiza o financeiro desde o primeiro cliente.
          </p>
          <Link to="/servicos" className="mt-6 min-h-11 inline-flex items-center font-semibold text-[#1E3A2B] underline underline-offset-4 decoration-[#B89758]">
            Conhecer o OECO Start
          </Link>
        </div>
      </div>
    </section>

    {/* 8. PERGUNTAS FREQUENTES */}
    <FaqList items={FAQ} />

    {/* 9. CHAMADA FINAL */}
    <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 text-center">
      <h2 className={h2}>Saiba onde o seu lucro está indo</h2>
      <div className="mt-10">
        <Cta />
      </div>
    </section>
  </div>
);
