import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, MessageCircle } from 'lucide-react';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';
import { buildWhatsAppLink } from '@/utils/whatsapp';

// ==========================================
// CHECK-UP FINANCEIRO — perguntas de sim/não
// Só respostas do visitante; nenhum valor em R$ estimado.
// ==========================================

export type Segment = 'advocacia' | 'servicos' | 'saude' | 'comercio' | 'outro';

interface Question {
  id: string;
  text: string;
  /** Texto do sinal de alerta quando a resposta indica risco. */
  alert: string;
  /** Resposta que indica que está tudo bem. */
  healthy: 'sim' | 'nao';
  segments?: Segment[];
}

const SEGMENTS: { id: Segment; label: string }[] = [
  { id: 'advocacia', label: 'Escritório de advocacia' },
  { id: 'servicos', label: 'Serviços / consultoria' },
  { id: 'saude', label: 'Saúde / clínica' },
  { id: 'comercio', label: 'Comércio' },
  { id: 'outro', label: 'Outro segmento' },
];

const QUESTIONS: Question[] = [
  {
    id: 'pf-pj',
    text: 'Você paga despesas pessoais pela conta da empresa (ou o contrário)?',
    healthy: 'nao',
    alert: 'Dinheiro pessoal e da empresa misturados: o resultado real fica escondido e a retirada dos sócios perde referência.',
  },
  {
    id: 'retirada',
    text: 'Você sabe quanto pode retirar este mês sem apertar o caixa?',
    healthy: 'sim',
    alert: 'Retiradas sem referência: o risco é descobrir o aperto só quando a conta já não fecha.',
  },
  {
    id: 'receber',
    text: 'Você sabe hoje quanto tem a receber, de quem e quando, sem montar uma planilha na hora?',
    healthy: 'sim',
    alert: 'Contas a receber sem controle: atrasos passam despercebidos e a cobrança vira improviso.',
  },
  {
    id: 'pagar',
    text: 'No último trimestre, pagou alguma multa ou juros por conta paga em atraso?',
    healthy: 'nao',
    alert: 'Multas e juros por atraso: sinal de que as contas a pagar não estão programadas.',
  },
  {
    id: 'dre',
    text: 'Você fecha o mês com um resultado (receitas menos custos), e não só olhando o saldo do banco?',
    healthy: 'sim',
    alert: 'Sem fechamento mensal: o saldo do banco não diz se o mês deu lucro ou prejuízo.',
  },
  {
    id: 'margem',
    text: 'Você sabe quais clientes, contratos ou serviços dão mais margem?',
    healthy: 'sim',
    alert: 'Margem por cliente desconhecida: é difícil decidir preço, foco e o que deixar de fazer.',
  },
  {
    id: 'projecao',
    text: 'Você tem uma projeção de caixa para os próximos 90 dias?',
    healthy: 'sim',
    alert: 'Sem projeção de caixa: os meses fracos chegam sem aviso.',
  },
  {
    id: 'custas',
    text: 'As custas e despesas que o escritório adianta para clientes são controladas e reembolsadas?',
    healthy: 'sim',
    segments: ['advocacia'],
    alert: 'Custas adiantadas sem controle: valores do escritório ficam parados ou não voltam.',
  },
  {
    id: 'alvaras',
    text: 'Os valores de alvarás e repasses a clientes ficam separados do dinheiro do escritório?',
    healthy: 'sim',
    segments: ['advocacia'],
    alert: 'Repasses misturados ao caixa: o escritório pode parecer ter mais dinheiro do que tem.',
  },
  {
    id: 'cartao',
    text: 'Você confere as taxas e os repasses das maquininhas de cartão?',
    healthy: 'sim',
    segments: ['saude', 'comercio', 'servicos', 'outro'],
    alert: 'Taxas de cartão sem conferência: diferenças entre o vendido e o recebido passam sem ninguém ver.',
  },
  {
    id: 'lucros',
    text: 'A distribuição de lucros aos sócios é feita com a contabilidade em dia?',
    healthy: 'sim',
    alert: 'Distribuição de lucros sem contabilidade regular: vale revisar com o contador o tratamento fiscal dessas retiradas.',
  },
  {
    id: 'regime',
    text: 'O regime tributário da empresa foi revisado nos últimos 12 meses?',
    healthy: 'sim',
    alert: 'Regime tributário sem revisão recente: mudanças em faturamento e folha (como o Fator R no Simples) podem justificar uma nova análise com o contador.',
  },
];

type Answer = 'sim' | 'nao';

const LEVELS = [
  {
    min: 0,
    title: 'Caixa no escuro',
    text: 'Hoje as decisões financeiras dependem mais de intuição do que de números. A boa notícia: é o cenário em que a organização traz mais clareza, mais rápido.',
  },
  {
    min: 50,
    title: 'Organizado no básico',
    text: 'A rotina existe, mas ainda faltam peças para enxergar o resultado e decidir com segurança.',
  },
  {
    min: 80,
    title: 'Pronto para decidir com números',
    text: 'A base está bem cuidada. O próximo passo é transformar esses dados em análise e planejamento.',
  },
];

export const FinancialCheckup: React.FC<{ initialSegment?: Segment | null }> = ({ initialSegment = null }) => {
  const { openModal } = useDiagnosticModal();
  const [segment, setSegment] = useState<Segment | null>(initialSegment);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const questions = useMemo(
    () => (segment ? QUESTIONS.filter((q) => !q.segments || q.segments.includes(segment)) : []),
    [segment]
  );

  const finished = segment !== null && step >= questions.length;
  const current = questions[step];
  const progress = segment ? Math.min(step / questions.length, 1) : 0;

  const alerts = questions.filter((q) => answers[q.id] && answers[q.id] !== q.healthy);
  const healthyCount = questions.length - alerts.length;
  const score = questions.length ? Math.round((healthyCount / questions.length) * 100) : 0;
  const level = [...LEVELS].reverse().find((l) => score >= l.min) ?? LEVELS[0];

  const answer = (value: Answer) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setSegment(null);
    setStep(0);
    setAnswers({});
  };

  const back = () => {
    if (step === 0) setSegment(null);
    else setStep((s) => s - 1);
  };

  const whatsappSummary = () => {
    const seg = SEGMENTS.find((s) => s.id === segment)?.label ?? '';
    const lines = [
      'Olá! Fiz o check-up financeiro no site da OECO.',
      `Segmento: ${seg}`,
      `Resultado: ${level.title} (${healthyCount} de ${questions.length} pontos em ordem)`,
      alerts.length ? `Sinais de alerta: ${alerts.map((a) => a.alert.split(':')[0]).join('; ')}.` : '',
      'Gostaria de receber o resumo e entender os próximos passos.',
    ].filter(Boolean);
    return buildWhatsAppLink(lines.join('\n'));
  };

  const optionBtn =
    'w-full sm:w-auto min-w-[140px] min-h-14 rounded-full px-8 py-4 text-base font-semibold tracking-wide border transition-all duration-200 cursor-pointer';

  return (
    <section
      id="check-up"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8] bg-[#F4F1EA]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
            Check-up financeiro · 2 minutos
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight mt-3 leading-tight">
            Onde o seu financeiro está <span className="italic text-[#1E3A2B]">pedindo atenção</span>?
          </h2>
          <p className="mt-4 text-[#4A443E] text-lg">
            Responda perguntas rápidas de sim ou não. Em 2 minutos, você recebe os pontos de atenção do seu escritório.
          </p>
        </div>

        {/* O fio: linha de progresso */}
        <div className="relative h-px bg-[#E5E0D8] mb-10" aria-hidden>
          <motion.div
            className="absolute left-0 top-0 h-px bg-[#1E3A2B]"
            animate={{ width: `${(finished ? 1 : progress) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute -top-[3px] w-[7px] h-[7px] rounded-full bg-[#1E3A2B]"
            animate={{ left: `calc(${(finished ? 1 : progress) * 100}% - 3px)` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        <div className="rounded-3xl bg-[#F9F7F2] border border-[#E5E0D8] p-6 sm:p-12 min-h-[320px] shadow-[0_24px_60px_-32px_rgba(28,25,23,0.3)]">
          <AnimatePresence mode="wait">
            {!segment && (
              <motion.div
                key="segment"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#8C8275] mb-3">Para começar</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mb-8">Qual é o seu tipo de negócio?</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SEGMENTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSegment(s.id);
                        setStep(0);
                        setAnswers({});
                      }}
                      className="text-left px-5 py-4 rounded-2xl border border-[#E5E0D8] hover:border-[#1E3A2B] hover:bg-white text-[#1C1917] transition-colors cursor-pointer flex items-center justify-between group"
                    >
                      <span>{s.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#8C8275] group-hover:text-[#1E3A2B] group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {segment && current && !finished && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#8C8275] mb-3">
                  Pergunta {step + 1} de {questions.length}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] leading-snug mb-10">{current.text}</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => answer('sim')}
                    className={`${optionBtn} border-[#1C1917] bg-[#1C1917] text-[#F9F7F2] hover:bg-[#1E3A2B] hover:border-[#1E3A2B]`}
                  >
                    Sim
                  </button>
                  <button
                    type="button"
                    onClick={() => answer('nao')}
                    className={`${optionBtn} border-[#1C1917] text-[#1C1917] hover:bg-white`}
                  >
                    Não
                  </button>
                </div>
                <button
                  type="button"
                  onClick={back}
                  className="mt-10 text-sm text-[#8C8275] hover:text-[#1C1917] inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Voltar
                </button>
              </motion.div>
            )}

            {finished && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Momento 2: o resultado chega como um relatório feito para a pessoa */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917]">Relatório do check-up</p>
                    <p className="mt-1 text-sm text-[#5F5850]">
                      {SEGMENTS.find((s) => s.id === segment)?.label} · {new Date().toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <img src="/images/brand/sublogo-oeco-green.png" alt="" className="hidden sm:block h-8 w-auto opacity-80" />
                </div>
                <svg aria-hidden viewBox="0 0 600 12" preserveAspectRatio="none" className="mt-5 mb-8 h-3 w-full">
                  <motion.path
                    d="M0 6 C100 0 200 12 300 6 S500 0 600 6"
                    fill="none"
                    stroke="#B89758"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                  />
                </svg>
                <div className="flex items-center gap-5 sm:gap-8 mb-4">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 18 }}
                    className="shrink-0 grid place-items-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#1E3A2B] text-[#1E3A2B]"
                  >
                    <span className="font-serif text-2xl sm:text-3xl leading-none">
                      {healthyCount}<span className="text-base text-[#5F5850]">/{questions.length}</span>
                    </span>
                  </motion.div>
                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#1E3A2B] leading-tight">{level.title}</h3>
                    <p className="mt-1 text-sm text-[#5F5850]">{healthyCount} de {questions.length} pontos em ordem</p>
                  </div>
                </div>
                <p className="text-[#4A443E] text-lg leading-relaxed mb-8">{level.text}</p>

                {alerts.length > 0 && (
                  <div className="mb-10">
                    <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917] mb-4">
                      Sinais de alerta ({alerts.length})
                    </p>
                    <ul className="space-y-3">
                      {alerts.map((a, i) => (
                        <motion.li
                          key={a.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.9 + i * 0.25 }}
                          className="flex gap-4 border-l-2 border-[#B45309] pl-4 py-1 text-[#1C1917]"
                        >
                          {a.alert}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-[#E5E0D8] pt-8 space-y-4">
                  <p className="text-[#4A443E]">
                    No <strong className="text-[#1C1917]">diagnóstico financeiro</strong>, olhamos esses pontos com
                    os seus números e você recebe as prioridades para o trimestre.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => openModal()}
                      className="min-h-14 rounded-full px-7 py-4 bg-[#1E3A2B] hover:bg-[#14281D] text-[#F9F7F2] text-base font-semibold inline-flex items-center justify-center gap-3 transition-colors cursor-pointer group"
                    >
                      Agendar meu diagnóstico
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href={whatsappSummary()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-14 rounded-full px-7 py-4 border border-[#1C1917]/30 text-[#1C1917] hover:bg-white text-base font-semibold inline-flex items-center justify-center gap-3 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Receber o resumo no WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={restart}
                    className="text-sm text-[#8C8275] hover:text-[#1C1917] inline-flex items-center gap-2 pt-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Refazer o check-up
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
