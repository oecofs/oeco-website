import React, { useState } from 'react';
import { motion, useScroll, MotionConfig, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, Instagram } from 'lucide-react';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';
import { FinancialCheckup, type Segment } from '@/components/FinancialCheckup';
import { section, h2, primaryBtn, secondaryBtn, photo, photoFrame, FaqList, DiagnosticoCta } from '@/components/PageBlocks';

// Textos aprovados em 17/12/2026 (doc "Texto da nova Home da OECO").

const CASES: { id: string; label: string; promise: string; plan: string; segment: Segment | null }[] = [
  {
    id: 'comecando',
    label: 'Sou advogado e estou começando',
    promise: 'Comece com as notas, os recebimentos e as contas organizados desde o primeiro cliente.',
    plan: 'OECO Start, R$ 97/mês',
    segment: 'advocacia',
  },
  {
    id: 'com-clientes',
    label: 'Sou advogado e já tenho clientes',
    promise: 'Saiba quanto sobra de cada honorário.',
    plan: 'BPO Financeiro Operacional',
    segment: 'advocacia',
  },
  {
    id: 'escritorio',
    label: 'Tenho um escritório de advocacia',
    promise: 'Saiba quanto o escritório lucrou e quanto cada sócio pode retirar.',
    plan: 'BPO Financeiro Estratégico',
    segment: 'advocacia',
  },
  {
    id: 'outra',
    label: 'Tenho outro tipo de empresa',
    promise: 'Saiba quanto do faturamento vira lucro.',
    plan: 'BPO Financeiro',
    segment: null,
  },
];

const LEDGER = [
  { label: 'Alvará a repassar ao cliente', value: '− R$ 42.000' },
  { label: 'Impostos do mês', value: '− R$ 9.000' },
  { label: 'Contas e salários até o fim do mês', value: '− R$ 17.000' },
];

const MONTH = [
  { day: 'Dia 5', text: 'O alvará caiu na conta. Quanto disso é do cliente?' },
  { day: 'Dia 12', text: 'A nota do honorário saiu às 23h, depois da audiência.' },
  { day: 'Dia 20', text: 'Uma conta venceu na semana do júri. Juros e multa.' },
  { day: 'Dia 30', text: 'O saldo parece bom, mas ninguém sabe dizer se o mês deu lucro.' },
];

const RESULTS = [
  ['Você entende os seus números', 'O relatório do mês vem em linguagem simples: o que mudou, por quê e o que decidir.'],
  ['Você descobre onde o lucro escapa', 'Honorário sem cobrança, juros, taxas e custas que não voltaram ficam à vista.'],
  ['Você sabe quanto cobrar', 'Cada serviço com o seu custo e a sua margem: dá para ver se o honorário paga o trabalho.'],
  ['Você sabe quanto pode retirar', 'A retirada dos sócios passa a sair do resultado, sem apertar o caixa.'],
  ['O dinheiro do cliente fica no lugar dele', 'Alvarás, repasses e custas controlados no módulo jurídico do sistema.'],
  ['O financeiro anda sem você empurrar', 'Os gargalos da rotina são resolvidos, e o seu contador recebe tudo pronto.'],
];

const FAQ = [
  ['Já tenho contador. Preciso da OECO?', 'Contabilidade e gestão financeira se completam. O contador cuida das obrigações fiscais; a OECO cuida da rotina do dinheiro e do resultado do mês, e entrega tudo organizado para ele.'],
  ['Como é definido o preço?', 'Cada escritório recebe, paga e cresce de um jeito. Por isso o serviço é montado a partir do diagnóstico, e o valor é definido junto com você.'],
  ['A OECO mexe no meu dinheiro?', 'A OECO prepara os pagamentos no seu banco e você aprova. Não sacamos nem assinamos.'],
  ['E o sigilo dos dados dos meus clientes?', 'Os dados do seu escritório e dos seus clientes são usados apenas para prestar o serviço e tratados conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018). Cada pessoa da equipe acessa só os clientes com quem trabalha, e o contrato tem cláusula de confidencialidade. A OECO só fala com os seus clientes se você contratar a cobrança, e do jeito que vocês combinarem.'],
  ['Vai me dar trabalho no começo?', 'A implantação leva 30 dias, com revisão no fim do primeiro mês. Você participa da reunião de início e libera os acessos; o resto fica com a gente.'],
  ['Estou começando. A OECO é para mim?', 'Sim. O OECO Start organiza o financeiro desde o primeiro cliente, por R$ 97 por mês. Quando o escritório crescer, o diagnóstico mostra o próximo passo.'],
  ['Vocês atendem outros tipos de empresa?', 'Sim. Atendemos também empresas de serviços, clínicas e comércio. O check-up tem perguntas para cada caso.'],
  ['O que é BPO financeiro?', 'BPO financeiro é passar a rotina do financeiro para uma empresa especializada: contas a pagar e a receber, notas, conciliação bancária e relatórios. O dono continua decidindo e aprovando os pagamentos; a operação fica com a equipe de fora.'],
  ['Qual a diferença entre BPO financeiro e contabilidade?', 'A contabilidade cuida das obrigações com o governo: impostos, folha e balanço. O BPO financeiro cuida do dinheiro no dia a dia e mostra o resultado do mês para o dono decidir. Os dois se completam, e a OECO entrega tudo organizado ao contador.'],
  ['Como funciona o BPO financeiro para escritório de advocacia?', 'Além da rotina comum, o escritório precisa controlar o que não é dele: alvarás a repassar, repasses e custas adiantadas. A OECO faz esse controle no módulo jurídico do sistema e mostra quanto sobra de cada honorário.'],
  ['Quanto custa um BPO financeiro?', 'Depende do volume e da complexidade de cada escritório. Por isso a OECO define o valor depois do diagnóstico.'],
  ['O que é CFO as a Service?', 'É ter um diretor financeiro sem contratar um em tempo integral. Ele ajuda a definir quanto cobrar, metas, indicadores e decisões de crescimento, e prepara os números para sócios e investidores.'],
];

const WovenThread: React.FC = () => {
  const still = useReducedMotion();
  const strand = (d: string, color: string, delay: number) => (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      initial={{ pathLength: still ? 1 : 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.8, delay, ease: 'easeInOut' }}
    />
  );
  return (
    <svg aria-hidden viewBox="0 0 600 40" className="mx-auto my-8 w-full max-w-md h-8">
      {strand('M10 20 C 85 0, 165 40, 240 20 S 390 0, 465 20 S 560 40, 590 20', '#1E3A2B', 0.5)}
      {strand('M10 20 C 85 40, 165 0, 240 20 S 390 40, 465 20 S 560 0, 590 20', '#B89758', 0.8)}
    </svg>
  );
};

export const HomePage: React.FC = () => {
  const { openModal } = useDiagnosticModal();
  const { scrollYProgress } = useScroll();
  const [activeCase, setActiveCase] = useState<string | null>(null);
  const [checkupSegment, setCheckupSegment] = useState<Segment | null>(null);
  const [checkupKey, setCheckupKey] = useState(0);

  const chosen = CASES.find((c) => c.id === activeCase);

  const startCheckup = (segment: Segment | null = null) => {
    setCheckupSegment(segment);
    setCheckupKey((k) => k + 1); // reinicia o check-up já no perfil escolhido
    document.getElementById('check-up')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F9F7F2] text-[#1C1917] selection:bg-[#1E3A2B] selection:text-white relative">

        {/* O fio da tecelã: uma linha que se tece enquanto o leitor desce e liga as seções */}
        <div aria-hidden className="hidden lg:block fixed left-6 top-0 h-screen w-px bg-[#E5E0D8] z-10 pointer-events-none">
          <motion.div className="w-px h-full bg-[#1E3A2B] origin-top" style={{ scaleY: scrollYProgress }} />
        </div>

        {/* 1. TOPO */}
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28 px-5 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
          <motion.div
            className="max-w-5xl mx-auto text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="inline-block rounded-full border border-[#1E3A2B]/25 px-4 py-2 text-xs sm:text-sm uppercase tracking-[0.16em] font-bold text-[#1E3A2B]">
              BPO Financeiro para advogados e escritórios de advocacia
            </p>
            <h1 className="font-serif text-[3.2rem] sm:text-7xl lg:text-[5.5rem] font-normal tracking-tight leading-[1.02] mt-8">
              Faturamento é vaidade
              <br />
              <span className="italic text-[#1E3A2B]">Lucro é sanidade</span>
            </h1>
            <WovenThread />
            <p className="text-xl sm:text-2xl text-[#3F3A35] max-w-3xl mx-auto leading-relaxed">
              Com o Método OECO, você entende os números do escritório, descobre onde o lucro escapa e sabe quanto cobrar e retirar.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button type="button" onClick={() => openModal()} className={`${primaryBtn} w-full sm:w-auto`}>
                Agendar meu diagnóstico
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button type="button" onClick={() => startCheckup()} className={`${secondaryBtn} w-full sm:w-auto`}>
                Fazer o check-up (2 min)
              </button>
            </div>
          </motion.div>

          <div className="max-w-4xl mx-auto mt-16">
            <h2 className="font-serif text-2xl text-center text-[#1C1917]">Qual é o seu caso?</h2>
            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              {CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={activeCase === c.id}
                  onClick={() => setActiveCase(c.id)}
                  className={`text-left px-6 py-5 rounded-2xl border transition-all hover:-translate-y-0.5 cursor-pointer ${
                    activeCase === c.id
                      ? 'border-[#1E3A2B] bg-white text-[#1C1917]'
                      : 'border-[#E5E0D8] hover:border-[#1E3A2B] hover:bg-white text-[#1C1917]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            {chosen && (
              <motion.div
                key={chosen.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-3xl border border-[#E5E0D8] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
              >
                <div>
                  <p className="font-serif text-xl text-[#1C1917]">{chosen.promise}</p>
                  <p className="text-sm text-[#5F5850] mt-2">Indicado para você: {chosen.plan}</p>
                </div>
                <button type="button" onClick={() => startCheckup(chosen.segment)} className={`${primaryBtn} shrink-0`}>
                  Começar o check-up
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* 2. O SALDO QUE SE DESFAZ */}
        <section className={section}>
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>R$ 84.000 na conta. Quanto disso é do escritório?</h2>
            <div className="mt-12 rounded-3xl border border-[#E5E0D8] bg-white p-6 sm:p-10 shadow-[0_24px_60px_-32px_rgba(28,25,23,0.35)] font-mono text-sm sm:text-base">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C8275] font-sans mb-6">Exemplo ilustrativo</p>
              <div className="flex justify-between pb-4 border-b border-[#E5E0D8]">
                <span>Saldo na conta</span>
                <span>R$ 84.000</span>
              </div>
              {LEDGER.map((l) => (
                <div key={l.label} className="flex justify-between gap-4 py-4 border-b border-[#E5E0D8] text-[#4A443E]">
                  <span>{l.label}</span>
                  <span className="shrink-0">{l.value}</span>
                </div>
              ))}
              <div className="flex justify-between pt-5 text-[#1E3A2B] font-bold">
                <span>Do escritório, de verdade</span>
                <span>R$ 16.000</span>
              </div>
            </div>
            <p className="mt-8 text-lg text-[#4A443E] leading-relaxed">
              Saldo alto não quer dizer mês bom. A OECO mostra o que é do escritório, o que é de terceiros e quanto o mês realmente deixou de lucro.
            </p>
          </div>
        </section>

        {/* 3. O MÊS DE QUEM CUIDA SOZINHO */}
        <section className={`${section} bg-[#F4F1EA]`}>
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>Um mês comum no escritório</h2>
            <ol className="mt-12 border-l border-[#1E3A2B]">
              {MONTH.map((m) => (
                <li key={m.day} className="pl-6 sm:pl-8 pb-10 last:pb-0 relative">
                  <span aria-hidden className="absolute -left-[4px] top-2 w-[7px] h-[7px] rounded-full bg-[#1E3A2B]" />
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">{m.day}</p>
                  <p className="font-serif text-xl sm:text-2xl text-[#1C1917] mt-2">{m.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-lg text-[#4A443E]">Cada tarefa toma pouco tempo. Somadas, quanto custam do seu mês?</p>
          </div>
        </section>

        {/* 4. CHECK-UP */}
        <FinancialCheckup key={checkupKey} initialSegment={checkupSegment} />

        {/* 5. O QUE MUDA */}
        <section className={section}>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <h2 className={h2}>O que muda quando a OECO entra</h2>
            </div>
            <ol className="lg:col-span-7 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              {RESULTS.map(([title, text], i) => (
                <li key={title} className="py-8 flex gap-6">
                  <span className="font-serif text-4xl text-[#B89758] leading-none w-10 shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917]">{title}</h3>
                    <p className="text-[#4A443E] mt-2 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>


        {/* 7. BPO FINANCEIRO E CFO AS A SERVICE (resumo; o completo fica em /servicos) */}
        <section className={section}>
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>Dois jeitos de trabalhar com a OECO</h2>
            <div className="mt-12 grid sm:grid-cols-2 gap-4">
              {[
                ['BPO Financeiro', 'Para enxergar e organizar', 'Os números do mês claros, onde o lucro escapa e quanto você pode retirar.'],
                ['CFO as a Service', 'Para decidir e crescer', 'Quanto cobrar, metas e indicadores todo mês e números prontos para sócios e investidores.'],
              ].map(([name, role, text]) => (
                <Link key={name} to="/servicos" className="block rounded-3xl border border-[#E5E0D8] bg-white p-6 sm:p-8 transition-all hover:-translate-y-0.5 hover:border-[#1E3A2B]">
                  <h3 className="font-serif text-2xl text-[#1C1917]">{name}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B] mt-2">{role}</p>
                  <p className="text-[#4A443E] mt-4 leading-relaxed">{text}</p>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-5 text-center">
              <Link to="/servicos" className={primaryBtn}>
                Conheça nossos serviços
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/servicos#oeco-start" className="min-h-11 inline-flex items-center text-[#4A443E] hover:text-[#1C1917] underline underline-offset-4 decoration-[#B89758]">
                Está começando? Conheça o OECO Start, R$ 97/mês
              </Link>
            </div>
          </div>
        </section>

        {/* 8. QUEM FAZ */}
        <section className={`${section} bg-[#F4F1EA]`}>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className={photoFrame}>
                <img src="/images/ensaio/matheus-sofa-busto.jpg" alt="Matheus Marques, fundador da OECO" loading="lazy" className={photo} />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <h2 className={h2}>Quem cuida dos seus números</h2>
              <p className="text-lg text-[#4A443E] leading-relaxed">
                Sou Matheus Marques, contador e mestre em Ciências Contábeis pela UFRJ. Trabalhei com demonstrações financeiras em Furnas, com BPO e com controladoria em startups. De 2022 a 2026, na Carta, nos Estados Unidos, fiz a implantação contábil de fundos de investimento.
              </p>
              <p className="text-lg text-[#4A443E] leading-relaxed">
                Amo a ciência contábil e não suporto a burocracia que a cerca. A OECO existe para que o número volte a servir a quem decide.
              </p>
              <p className="font-serif text-xl text-[#1C1917]">Matheus Marques · Contador, CRC 127150/O</p>
              <div className="pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center gap-6 text-sm text-[#4A443E]">
                <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#1E3A2B]" />(21) 97341-3967</span>
                <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#1E3A2B]" />marques@oecofs.com</span>
                <span className="flex items-center gap-2"><Instagram className="w-4 h-4 text-[#1E3A2B]" />@cfomarques</span>
              </div>
            </div>
          </div>
        </section>

        {/* 11. DIAGNÓSTICO: chamada principal, antes das perguntas */}
        <DiagnosticoCta />

        {/* 12. DÚVIDAS (depoimentos entram antes daqui quando houver depoimentos autorizados) */}
        <FaqList items={FAQ} />
      </div>
    </MotionConfig>
  );
};
