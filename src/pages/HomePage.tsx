import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Receipt, 
  TrendingUp, 
  Users2, 
  Network, 
  Building2, 
  Award, 
  Globe2, 
  Layers, 
  Clock, 
  Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui/card';
import { BackgroundBeams } from '@/components/ui/background-beams';
import { StickyScroll } from '@/components/ui/sticky-scroll-reveal';
import { HoverEffect } from '@/components/ui/card-hover-effect';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';

// ==========================================
// SUBCOMPONENTE: MagneticButton (Física Exata)
// ==========================================
export function MagneticButton({ children, className, onClick }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    if (!ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-block ${className || ''}`}
    >
      <div onClick={onClick} className="cursor-pointer">
        {children}
      </div>
    </motion.div>
  );
}

// ==========================================
// CONTEÚDO: StickyScroll (O Fim da Fragmentação)
// ==========================================
const fragmentationComparisonContent = [
  {
    title: 'O Cenário Caótico Comum',
    description:
      'A maioria das empresas de serviços opera no escuro: um financeiro interno amador, notas fiscais emitidas com atraso, contas pessoais e da empresa misturadas, e um contador que só aparece para cobrar honorários e enviar guias de impostos no final do mês.',
    content: (
      <div className="flex h-full w-full flex-col justify-center p-6 bg-gradient-to-br from-red-950 via-stone-900 to-black text-white rounded-xl border border-red-900/40">
        <span className="text-xs uppercase font-extrabold tracking-wider text-red-400 mb-2">
          ❌ Modelo Fragmentado Tradicional
        </span>
        <h4 className="text-xl font-bold mb-3 text-red-100">
          Cegueira Operacional & Fuga de Caixa
        </h4>
        <ul className="space-y-2 text-xs text-stone-300">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Contador distante e puramente fiscal
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Conciliação bancária atrasada semanas
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Decisões baseadas em intuição, não dados
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Sócio sobrecarregado operando o caixa
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'A Trincheira Operacional (BPO)',
    description:
      'Na OECO, tudo começa na base. A rotina financeira é assumida por especialistas: conciliação matinal diária, contas a pagar agendadas no banco com segregação de segurança e régua preventiva de cobrança. O sócio sai do operacional e apenas autoriza.',
    content: (
      <div className="flex h-full w-full flex-col justify-center p-6 bg-gradient-to-br from-[#122318] via-[#1A3324] to-[#0E1D14] text-white rounded-xl border border-[#4F6D46]/40">
        <span className="text-xs uppercase font-extrabold tracking-wider text-[#A3C999] mb-2">
          ✓ Pilar 1: BPO Financeiro OECO
        </span>
        <h4 className="text-xl font-bold mb-3 text-[#FAF5EB]">
          Engenharia de Rotina Impecável
        </h4>
        <ul className="space-y-2 text-xs text-stone-300">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3C999]" />
            Conciliação bancária diária matinal
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3C999]" />
            Agendamento seguro no internet banking
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3C999]" />
            Emissão rápida de NFS-e sem erros
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3C999]" />
            Relatório de fluxo de caixa mensal limpo
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'A Inteligência Fiscal (Contabilidade)',
    description:
      'Como a OECO cuida do financeiro diário, a contabilidade não espera o fim do mês para pedir documentos. Os lançamentos fiscais, o cálculo do Fator R estratégico e as apurações do Simples Nacional ocorrem em tempo real com economia tributária legal.',
    content: (
      <div className="flex h-full w-full flex-col justify-center p-6 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-950 text-white rounded-xl border border-stone-700">
        <span className="text-xs uppercase font-extrabold tracking-wider text-amber-300 mb-2">
          ✓ Pilar 2: Simples Nacional Estratégico
        </span>
        <h4 className="text-xl font-bold mb-3 text-stone-100">
          Blindagem & Economia Fiscal
        </h4>
        <ul className="space-y-2 text-xs text-stone-300">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            100% voltado para prestadores de serviços
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            Redução real de alíquota pelo Fator R
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            Folha e pró-labore em conformidade legal
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            Demonstrações oficiais com rigor UFRJ
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'A Direção Estratégica (CFO as a Service)',
    description:
      'Com dados limpos da rotina e da contabilidade, o CFO da OECO assume a mesa de decisões. Conduzimos reuniões mensais de comitê executivo, construímos o orçamento anual, modelamos cenários e direcionamos a expansão do seu negócio.',
    content: (
      <div className="flex h-full w-full flex-col justify-center p-6 bg-gradient-to-br from-[#1C1815] via-[#2A2420] to-[#120F0D] text-white rounded-xl border border-amber-600/30">
        <span className="text-xs uppercase font-extrabold tracking-wider text-[#E2C382] mb-2">
          ✓ Pilar 3: Diretoria de C-Level
        </span>
        <h4 className="text-xl font-bold mb-3 text-white">
          Comitê Executivo & Previsibilidade
        </h4>
        <ul className="space-y-2 text-xs text-stone-300">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E2C382]" />
            Planejamento orçamentário anual
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E2C382]" />
            Forecast dinâmico e revisão periódica
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E2C382]" />
            Modelagem de cenários e valuation
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E2C382]" />
            Reunião mensal executiva com os sócios
          </li>
        </ul>
      </div>
    ),
  },
];

// ==========================================
// DADOS: Os 5 Nichos Estratégicos (HoverEffect)
// ==========================================
const nicheItems = [
  {
    title: 'Construção Civil & Empreiteiras',
    description:
      'Gestão financeira de obras, controle rigoroso de medições físicas, centros de custo por canteiro e blindagem de retenções tributárias de subempreiteiros.',
    link: '/construcao-civil',
  },
  {
    title: 'Profissionais da Beleza & Estética',
    description:
      'Contabilidade e financeiro para salões, barbearias e profissionais autônomos. Aplicação estrita da Lei Salão-Parceiro e conciliação de cartões.',
    link: '/profissionais-da-beleza',
  },
  {
    title: 'Advogados & Sociedades Jurídicas',
    description:
      'Equilíbrio entre honorários de êxito e partidários, segregação de alvarás de clientes e distribuição isenta de lucros para sócios.',
    link: '/advogados',
  },
  {
    title: 'Clínicas de Saúde & Odontologia',
    description:
      'Combate a glosas médicas TISS/TUSS, aplicação do Fator R, Equiparação Hospitalar e repasse a médicos parceiros sem risco de bitributação.',
    link: '/clinicas-de-saude',
  },
  {
    title: 'Startups & Empresas Tech',
    description:
      'Controle dinâmico de Net Burn Rate e Runway, enquadramento fiscal para SaaS e estruturação contábil pronta para Due Diligence de investidores.',
    link: '/startups',
  },
];

// ==========================================
// COMPONENTE PRINCIPAL: HomePage
// ==========================================
export const HomePage: React.FC = () => {
  const { openModal } = useDiagnosticModal();
  const navigate = useNavigate();

  const scrollToTriad = () => {
    const el = document.getElementById('triade-oeco');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 selection:bg-[#4F6D46] selection:text-white relative overflow-hidden">
      
      {/* ============================================================ */}
      {/* DOBRA 1: HERO EDITORIAL DE ALTO PRESTÍGIO                   */}
      {/* ============================================================ */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-50 [background:radial-gradient(125%_125%_at_50%_15%,#ffffff_45%,#f1f5f9_100%)]">
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Headline H1 com Animação e Cadência de Leitura Impactante */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.14] flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1">
            {[
              // Bloco 1: A Solução (ritmo de oratória executiva)
              { text: "Inteligência", delay: 0.10, highlight: false },
              { text: "financeira", delay: 0.28, highlight: false },
              { text: "e", delay: 0.42, highlight: false },
              { text: "contábil", delay: 0.54, highlight: false },
              { text: "integrada", delay: 0.72, highlight: false },

              // Bloco 2: O Nicho (pausa respiratória de 320ms)
              { text: "para", delay: 1.04, highlight: false },
              { text: "empresas", delay: 1.20, highlight: false },
              { text: "de", delay: 1.34, highlight: false },
              { text: "serviços", delay: 1.48, highlight: false },

              // Bloco 3: O Gatilho de Tensão (pausa de 420ms)
              { text: "que", delay: 1.90, highlight: false },

              // Bloco 4: O Clímax Impactante ("recusam o amadorismo" - cadência solene de 400-450ms)
              { text: "recusam", delay: 2.35, highlight: true },
              { text: "o", delay: 2.75, highlight: true },
              { text: "amadorismo", delay: 3.15, highlight: true },
            ].map((word, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: word.highlight ? 22 : 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: word.highlight ? 0.55 : 0.40,
                  delay: word.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  word.highlight
                    ? "text-[#4F6D46] underline decoration-[#4F6D46]/30 underline-offset-8 inline-block font-black"
                    : "inline-block"
                }
              >
                {word.text}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline Explicativa - Surge harmoniosamente após o clímax do título */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.60, ease: "easeOut" }}
            className="text-base sm:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Da rotina diária de conciliação bancária ao planejamento tributário e direção de C-Level. Unimos <strong>BPO Financeiro</strong>, <strong>Contabilidade no Simples Nacional</strong> e <strong>CFO as a Service</strong> orientados por um Diagnóstico Profundo.
          </motion.p>

          {/* CTAs de Conversão com MagneticButton - Abrem logo após a leitura completa */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.85, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <MagneticButton onClick={openModal}>
              <Button
                size="lg"
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-6 rounded-2xl text-base shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 group"
              >
                <span>Agendar Sessão de Diagnóstico</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </MagneticButton>

            <Button
              variant="ghost"
              size="lg"
              onClick={scrollToTriad}
              className="text-stone-700 hover:text-slate-900 hover:bg-stone-200/50 font-bold px-6 py-6 rounded-2xl text-base transition-colors"
            >
              Conhecer a Tríade OECO ↓
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 2: A TRÍADE OECO (OS 3 PILARES NUCLEARES)              */}
      {/* ============================================================ */}
      <section id="triade-oeco" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Três frentes de atuação sob o mesmo teto
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Elimine a lacuna entre quem opera o dinheiro, quem calcula os impostos e quem planeja o crescimento. Nossas soluções foram desenhadas para trabalhar em harmonia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: BPO Financeiro */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="h-full flex flex-col justify-between bg-white border-stone-200/80 rounded-3xl p-2 hover:scale-[1.02] transition-transform duration-300 shadow-sm hover:shadow-md">
              <CardHeader className="space-y-3 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAF2E8] text-[#4F6D46] flex items-center justify-center font-bold">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">
                  BPO Financeiro
                </CardTitle>
                <CardDescription className="text-xs text-[#4F6D46] font-semibold uppercase tracking-wider">
                  Terceirização da Rotina Operacional
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-stone-600 flex-1">
                <p className="leading-relaxed">
                  Assumimos a esteira diária do seu negócio para libertar seu tempo e garantir precisão cirúrgica de caixa:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Emissão de Notas Fiscais:</strong> emissão ágil de NFS-e sem erros e em estrita conformidade tributária.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Conciliação bancária matinal:</strong> extratos, cartões e contas alinhados todo dia útil.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Contas a Pagar seguro:</strong> agendamento no banco sem permissão de saque/assinatura.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Contas a Receber ativo:</strong> régua de cobrança preventiva e gestão de recebíveis.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Fluxo de caixa mensal:</strong> relatórios analíticos para clareza absoluta de margem.</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="pt-4 border-t border-stone-100">
                <Button
                  onClick={() => navigate('/bpo-financeiro')}
                  variant="outline"
                  className="w-full border-stone-300 hover:bg-stone-50 font-bold rounded-xl text-xs py-5"
                >
                  Explorar BPO Financeiro ➔
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Card 2: Contabilidade Simples Nacional */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full flex flex-col justify-between bg-white border-stone-200/80 rounded-3xl p-2 hover:scale-[1.02] transition-transform duration-300 shadow-sm hover:shadow-md">
              <CardHeader className="space-y-3 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
                  <Receipt className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">
                  Contabilidade Simples Nacional
                </CardTitle>
                <CardDescription className="text-xs text-amber-800 font-semibold uppercase tracking-wider">
                  Exclusivo para Prestadores de Serviços
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-stone-600 flex-1">
                <p className="leading-relaxed">
                  Conformidade fiscal descomplicada com foco em economia tributária e segurança societária:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span><strong>Abertura e legalização:</strong> enquadramento correto (SLU/LTDA) e CNAEs estratégicos.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span><strong>Fator R estratégico:</strong> monitoramento da folha para reduzir alíquota de 15,5% para 6%.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span><strong>Departamento pessoal:</strong> folha, pró-labore dos sócios e eSocial sem passivos.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span><strong>Demonstrações contábeis:</strong> Balanço e DRE oficiais com rigor acadêmico de Mestre UFRJ.</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="pt-4 border-t border-stone-100">
                <Button
                  onClick={() => navigate('/contabilidade')}
                  variant="outline"
                  className="w-full border-stone-300 hover:bg-stone-50 font-bold rounded-xl text-xs py-5"
                >
                  Conhecer Contabilidade ➔
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Card 3: CFO as a Service */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="h-full flex flex-col justify-between bg-white border-stone-200/80 rounded-3xl p-2 hover:scale-[1.02] transition-transform duration-300 shadow-sm hover:shadow-md">
              <CardHeader className="space-y-3 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-900 flex items-center justify-center font-bold">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">
                  CFO as a Service
                </CardTitle>
                <CardDescription className="text-xs text-stone-600 font-semibold uppercase tracking-wider">
                  Diretoria Financeira Executiva
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-stone-600 flex-1">
                <p className="leading-relaxed">
                  Inteligência financeira avançada e governança estratégica para empresas em escala:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span><strong>Planejamento orçamentário:</strong> orçamento anual e forecast dinâmico para os próximos 12 meses.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span><strong>Modelagem de cenários:</strong> sensibilidade de margem (otimista, neutro, estresse) e valuation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span><strong>Comitê executivo mensal:</strong> reunião direta com os sócios para cobrança de metas e decisões.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span><strong>Relações bancárias:</strong> dossiês executivos para captação de recursos e negociação de taxas.</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="pt-4 border-t border-stone-100">
                <Button
                  onClick={() => navigate('/cfo-as-a-service')}
                  variant="outline"
                  className="w-full border-stone-300 hover:bg-stone-50 font-bold rounded-xl text-xs py-5"
                >
                  Descobrir CFO as a Service ➔
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 3: O FIM DA FRAGMENTAÇÃO (STICKY SCROLL REVEAL)       */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Por que o modelo isolado quebra as empresas?
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Role para baixo e veja o contraste direto entre o amadorismo desorganizado e a sinergia integrada da OECO.
          </p>
        </div>

        {/* Componente Aceternity StickyScroll */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-200">
          <StickyScroll content={fragmentationComparisonContent} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 4: ECOSSISTEMA DE 50+ PARCEIROS                        */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-stone-200/90 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm relative overflow-hidden"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#EAF2E8] text-[#4F6D46] flex items-center justify-center mx-auto shadow-inner">
            <Network className="w-7 h-7" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              A OECO é o radar que detecta o gargalo. Acionamos especialistas homologados da nossa rede de mais de 50 empresários.
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Enquanto contadores tradicionais apenas registram o passado, nós conectamos sua empresa com as soluções certas. Quando nosso diagnóstico revela problemas contratuais, riscos trabalhistas, gargalos de TI ou seguros patrimoniais, nós não deixamos você desamparado: acionamos imediatamente parceiros homologados do nosso ecossistema.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 5: GRID DE NICHOS (ACETERNITY HOVER EFFECT)            */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-6">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Soluções desenhadas para a realidade do seu nicho
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Não acreditamos em soluções genéricas. Entendemos as regras fiscais, os ciclos de faturamento e as dores específicas de cada segmento de serviços.
          </p>
        </div>

        {/* Componente Aceternity HoverEffect */}
        <div className="w-full">
          <HoverEffect items={nicheItems} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 6: AUTORIDADE DO FUNDADOR (BENTO GRID)                */}
      {/* ============================================================ */}
      {/* ============================================================ */}
      {/* DOBRA 6: AUTORIDADE DO FUNDADOR (BENTO GRID)                */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            A mente por trás da engenharia financeira da OECO
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Liderança que combina rigor acadêmico de elite, experiência em auditoria e vivência direta com fundos de investimento internacionais.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Bento Card 1: Destaque Máximo - Padrão Global Carta EUA (col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 bg-gradient-to-br from-[#1C1815] via-[#28211B] to-[#120F0D] text-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-lg border border-[#E2C382]/20 relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#E2C382]/15 text-[#E2C382] flex items-center justify-center font-bold">
                  <Globe2 className="w-6 h-6" />
                </div>
                <span className="text-xs font-black px-3 py-1 rounded-full bg-[#E2C382]/20 text-[#E2C382] border border-[#E2C382]/30 uppercase tracking-wider">
                  AUM &gt; US$ 300M
                </span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Carta (EUA) • Gestão de Fundos de VC & PE Americanos
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-2.5 leading-relaxed font-normal">
                  Experiência internacional imersiva lidando diretamente com fundadores e gestores de fundos de Venture Capital, Private Equity e Private Credit no ecossistema americano com centenas de milhões de dólares sob gestão. Esse mesmo nível de governança corporativa, rigor de auditoria e sofisticação estratégica é aplicado diretamente ao caixa da sua empresa.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#E2C382] font-semibold">
              <span>Governança de padrão internacional aplicada ao seu negócio</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Bento Card 2: Matheus Marques Perfil (col-span-1) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-1 bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm relative overflow-hidden"
          >
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#122318] text-white flex items-center justify-center font-bold text-lg shrink-0">
                  MM
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Matheus Marques
                  </h3>
                  <p className="text-xs text-[#4F6D46] font-semibold">
                    Fundador da OECO • CRC Ativo
                  </p>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Mestre em Ciências Contábeis pela UFRJ. Combina sólida formação acadêmica com vivência prática executiva para liderar cada sessão de diagnóstico e direcionar os clientes.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-stone-100 space-y-1.5 text-xs text-stone-500 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46] shrink-0" />
                <span>Mestre em Contabilidade (UFRJ)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46] shrink-0" />
                <span>Atendimento Consultivo Direto</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Lemobs - Prova de Execução (col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 bg-white border border-stone-200/90 rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#EAF2E8] text-[#4F6D46] flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-[#4F6D46] bg-[#EAF2E8] px-3 py-1 rounded-full uppercase tracking-wider">
                  Prova de Execução
                </span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-900">
                  Lemobs • Estruturação Financeira & Legado Operacional
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                  Estruturação completa da área financeira e das rotinas de controle do zero. Os processos, controles e arquitetura implantados continuam sustentando a operação e gerando eficiência anos após sua criação, comprovando que nossas soluções são construídas para durar.
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-stone-100 text-xs text-[#4F6D46] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#4F6D46]" />
              <span>Arquitetura de processos financeiros que perdura e escala</span>
            </div>
          </motion.div>

          {/* Bento Card 4: Furnas - Reduzido para card de apoio (col-span-1) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-1 bg-stone-50/80 border border-stone-200/80 rounded-3xl p-6 flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-stone-200 text-stone-700 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Furnas Centrais Elétricas
                </h4>
                <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                  Vivência na área de demonstrações contábeis e rotinas de auditoria em grande geradora de energia, consolidando o rigor técnico para balanços e DREs oficiais.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-stone-200/60 text-[11px] text-stone-500 font-medium">
              Rigor técnico de auditoria e conformidade fiscal
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 7: CTA FINAL DE ALTO IMPACTO (BLOCO ESCURO)            */}
      {/* ============================================================ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 text-center space-y-8 relative overflow-hidden shadow-2xl border border-stone-800"
        >
          {/* Feixes de fundo sutis no bloco escuro */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <BackgroundBeams />
          </div>

          <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Descubra onde seu negócio está sangrando caixa e qual o plano exato para crescer
            </h2>

            <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Agende uma sessão executiva de 60 minutos diretamente com nossa liderança. Faremos uma auditoria do seu fluxo financeiro, enquadramento fiscal e processos antes de prescrever qualquer serviço.
            </p>
          </div>

          <div className="relative z-10 pt-2">
            <MagneticButton onClick={openModal}>
              <Button
                size="lg"
                className="bg-[#4F6D46] hover:bg-[#3f5737] text-white font-bold px-10 py-7 rounded-2xl text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-3 group mx-auto"
              >
                <span>Solicitar Diagnóstico Financeiro de 60 minutos</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </MagneticButton>
          </div>
        </motion.div>
      </section>

    </div>
  );
};
