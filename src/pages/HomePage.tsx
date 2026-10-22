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
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Beams sutil com opacidade controlada */}
        <div className="absolute inset-0 pointer-events-none opacity-25">
          <BackgroundBeams />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Linha de Badges Sutis */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-full bg-white/80 border border-stone-200/80 shadow-xs backdrop-blur-md text-xs font-semibold text-stone-700"
          >
            <span className="flex items-center gap-1.5 text-[#4F6D46]">
              <ShieldCheck className="w-4 h-4" />
              Exclusivo para Empresas de Serviços
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1 text-stone-700">
              <Award className="w-3.5 h-3.5 text-stone-500" />
              Liderança Mestre UFRJ & CRC Ativo
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="text-stone-600">
              Atendimento Consultivo Direto
            </span>
          </motion.div>

          {/* Headline H1 Editorial */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]"
          >
            Inteligência financeira e contábil integrada para empresas de serviços que{' '}
            <span className="text-[#4F6D46] underline decoration-[#4F6D46]/30 underline-offset-8">
              recusam o amadorismo
            </span>
          </motion.h1>

          {/* Subheadline Explicativa */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Da rotina diária de conciliação bancária ao planejamento tributário e direção de C-Level. Unimos <strong>BPO Financeiro</strong>, <strong>Contabilidade no Simples Nacional</strong> e <strong>CFO as a Service</strong> orientados por um Diagnóstico Profundo.
          </motion.p>

          {/* CTAs de Conversão com MagneticButton */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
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

          <p className="text-xs text-stone-500 pt-1">
            ⏱️ Reunião executiva de 30 a 60 minutos • Análise de processos, tributação e gargalos de caixa
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 2: A TRÍADE OECO (OS 3 PILARES NUCLEARES)              */}
      {/* ============================================================ */}
      <section id="triade-oeco" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#4F6D46] bg-[#4F6D46]/10 px-3.5 py-1.5 rounded-full">
            A Tríade Estratégica OECO
          </span>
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
                    <span><strong>Conciliação bancária matinal:</strong> extratos, cartões e contas alinhados todo dia útil.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Contas a Pagar seguro:</strong> agendamento no banco sem permissão de saque/assinatura.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4F6D46] shrink-0 mt-0.5" />
                    <span><strong>Contas a Receber ativo:</strong> régua de cobrança preventiva e emissão ágil de NFS-e.</span>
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
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#4F6D46] bg-[#4F6D46]/10 px-3.5 py-1.5 rounded-full">
            O Fim da Fragmentação
          </span>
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

          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#4F6D46]">
              O Conselho Executivo Expandido
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              A OECO é o radar que detecta o gargalo. Acionamos especialistas homologados da nossa rede de mais de 50 empreendedores.
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Enquanto contadores tradicionais apenas registram o passado, nós conectamos sua empresa com as soluções certas. Quando nosso diagnóstico revela problemas contratuais, riscos trabalhistas, gargalos de TI ou seguros patrimoniais, nós não deixamos você desamparado: acionamos imediatamente parceiros homologados do nosso ecossistema.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-bold text-stone-700">
            <span className="px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200">
              ⚖️ Jurídico & Contratos
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200">
              💻 Tecnologia & Sistemas ERP
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200">
              🛡️ Seguros & Blindagem
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200">
              📈 Operações & Vendas
            </span>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 5: GRID DE NICHOS (ACETERNITY HOVER EFFECT)            */}
      {/* ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-6">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#4F6D46] bg-[#4F6D46]/10 px-3.5 py-1.5 rounded-full">
            Especialização Setorial
          </span>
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
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#4F6D46] bg-[#4F6D46]/10 px-3.5 py-1.5 rounded-full">
            Autoridade Executiva
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            A mente por trás da engenharia financeira da OECO
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Liderança que combina rigor acadêmico de elite, experiência em auditoria de grande porte e vivência direta com fundos de investimento internacionais.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Bento Card 1: Matheus Marques Perfil (Largo: col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#122318] text-white flex items-center justify-center font-bold text-lg">
                  MM
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Matheus Marques
                  </h3>
                  <p className="text-xs text-[#4F6D46] font-semibold">
                    Fundador da OECO • Mestre em Ciências Contábeis (UFRJ) • CRC Ativo
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Especialista em governança, finanças e contabilidade para empresas em crescimento. Criou a OECO com o compromisso de trazer a sofisticação e o rigor de governança de fundos internacionais para a rotina diária das PMEs prestadoras de serviços no Brasil.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-100 flex flex-wrap items-center gap-3 text-xs text-stone-500 font-medium">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46]" />
                Mestre em Ciências Contábeis UFRJ
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46]" />
                Contador Registrado (CRC)
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46]" />
                Atuação Consultiva Direta
              </span>
            </div>
          </motion.div>

          {/* Bento Card 2: Padrão Global Carta EUA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-br from-[#1C1815] to-[#2B231D] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-stone-800"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#E2C382]">
                <Globe2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#E2C382] font-extrabold">
                Padrão Global C-Level
              </span>
              <h4 className="text-lg font-bold text-white">
                Carta (EUA) • AUM &gt; US$ 300M
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Experiência internacional imersiva lidando diretamente com fundadores e gestores de fundos de Venture Capital, Private Equity e Private Credit no ecossistema americano.
              </p>
            </div>
            <div className="pt-4 text-[11px] text-[#E2C382] font-semibold">
              Rigor executivo aplicado ao seu caixa ➔
            </div>
          </motion.div>

          {/* Bento Card 3: Implantação e Legado Lemobs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2E8] text-[#4F6D46] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#4F6D46] font-extrabold">
                Capacidade de Implantação
              </span>
              <h4 className="text-lg font-bold text-slate-900">
                Lemobs • Legado Operacional
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Estruturação de processos e rotinas financeiras do zero. Processos implementados que continuam gerando impacto positivo e sustentabilidade operacional anos depois.
              </p>
            </div>
            <div className="pt-4 text-[11px] text-[#4F6D46] font-semibold">
              Arquitetura de processos que perdura
            </div>
          </motion.div>

          {/* Bento Card 4: Rigor de Grande Porte Furnas (Largo: col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-800 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] uppercase tracking-wider text-stone-500 font-extrabold">
                Rigor Contábil & Demonstrações Oficiais
              </span>
              <h4 className="text-lg font-bold text-slate-900">
                Furnas Centrais Elétricas • Demonstrações Contábeis & Auditoria
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Vivência na elaboração de balanços e notas explicativas para uma das maiores empresas de energia do país, consolidando os padrões mais exigentes de auditoria e conformidade fiscal.
              </p>
            </div>
            <div className="pt-4 text-[11px] text-stone-500 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4F6D46]" />
              Conhecimento técnico que blinda balanços patrimoniais e DREs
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FAF5EB] text-xs font-bold uppercase tracking-wider border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-[#A3C999]" />
              Primeiro Passo • Diagnóstico Estratégico
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Descubra onde seu negócio está sangrando caixa e qual o plano exato para crescer
            </h2>

            <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Agende uma sessão executiva de 30 a 60 minutos diretamente com nossa liderança. Faremos uma auditoria do seu fluxo financeiro, enquadramento fiscal e processos antes de prescrever qualquer serviço.
            </p>
          </div>

          <div className="relative z-10 pt-2">
            <MagneticButton onClick={openModal}>
              <Button
                size="lg"
                className="bg-[#4F6D46] hover:bg-[#3f5737] text-white font-bold px-10 py-7 rounded-2xl text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-3 group mx-auto"
              >
                <span>Solicitar Diagnóstico Financeiro (30 a 60 min)</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </MagneticButton>
          </div>

          <div className="relative z-10 pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#A3C999]" /> Reunião de 30 a 60 minutos
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-[#A3C999]" /> Focado em Prestadores de Serviços
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#A3C999]" /> Sigilo absoluto de dados
            </span>
          </div>
        </motion.div>
      </section>

    </div>
  );
};
