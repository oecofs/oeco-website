import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  ChevronRight,
  Phone,
  Mail,
  Instagram
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';
import { FinancialCheckup } from '@/components/FinancialCheckup';

// ==========================================
// DADOS ESTRUTURAIS: OS 5 NICHOS ESTRATÉGICOS
// (Advocacia primeiro: segmento prioritário)
// ==========================================
interface NicheData {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  link: string;
}

const NICHES_DATA: NicheData[] = [
  {
    id: 'advogados',
    number: '01',
    title: 'Advogados & Sociedades Jurídicas',
    tagline: 'Equilíbrio de honorários, alvarás segregados e distribuição isenta',
    summary:
      'Suavizamos a volatilidade entre honorários de êxito e receitas partidárias mensais. Mantemos a segregação estrita de alvarás de clientes e organizamos a distribuição de lucros com respaldo contábil.',
    deliverables: [
      'Segregação mandatória de alvarás e custas em trânsito',
      'Planejamento de caixa para neutralizar a montanha-russa do êxito judicial',
      'Distribuição de lucros aos sócios com respaldo contábil'
    ],
    link: '/advogados'
  },
  {
    id: 'construcao-civil',
    number: '02',
    title: 'Construção Civil & Empreiteiras',
    tagline: 'Gestão de canteiros, medições e retenções tributárias na fonte',
    summary:
      'Eliminamos o abismo financeiro entre a medição física no canteiro e a liquidação do cliente. Estruturamos centros de custos individuais por obra para blindar o fluxo contra duplicidades de compras e passivos de subempreiteiros.',
    deliverables: [
      'Centros de custo e DRE segregados por canteiro de obras',
      'Controle do descasamento temporal entre medição física e caixa',
      'Auditoria rigorosa de retenções (INSS, ISS e tributos de subempreiteiros)'
    ],
    link: '/construcao-civil'
  },
  {
    id: 'clinicas-de-saude',
    number: '03',
    title: 'Clínicas de Saúde & Médicos Especialistas',
    tagline: 'Combate a glosas TISS/TUSS, Fator R e repasses médicos limpos',
    summary:
      'Garantimos que o faturamento enviado aos convênios se converta em liquidez bancária real sem perdas invisíveis por glosas. Otimizamos o enquadramento societário e a folha para garantir a menor carga tributária legítima.',
    deliverables: [
      'Rastreamento e combate ativo a glosas médicas de operadoras',
      'Otimização do Fator R e eliminação de bitributação em repasses a terceiros',
      'Planejamento de fluxo para suportar o ciclo de 60 a 90 dias de convênios'
    ],
    link: '/clinicas-de-saude'
  },
  {
    id: 'startups',
    number: '04',
    title: 'Startups & Empresas de Tecnologia',
    tagline: 'Runway dinâmico, Net Burn Rate e governança para Due Diligence',
    summary:
      'Traduzimos métricas operacionais em demonstrações financeiras consistentes para conselhos e investidores. Monitoramos o runway e estruturamos o balanço para passar com excelência por auditorias e rodadas de investimento.',
    deliverables: [
      'Modelagem e acompanhamento rigoroso de Burn Rate e Runway',
      'Demonstrações financeiras auditáveis preparadas para Due Diligence',
      'Parametrização contábil para negócios de software e tecnologia'
    ],
    link: '/startups'
  },
  {
    id: 'profissionais-da-beleza',
    number: '05',
    title: 'Profissionais da Beleza & Clínicas de Estética',
    tagline: 'Lei Salão-Parceiro, conciliação de cartões e precificação real',
    summary:
      'Substituímos o amadorismo da mistura entre conta pessoal e da empresa por regras claras de divisão. Aplicamos a Lei Salão-Parceiro para tributar apenas a cota-parte legítima do salão e estancar sangrias em taxas de antecipação.',
    deliverables: [
      'Emissão correta e blindagem fiscal sob a Lei 13.352/2016 (Salão-Parceiro)',
      'Conciliação cirúrgica de adquirentes de cartão e taxas de antecipação',
      'Matemática de precificação com custo real de produto e tempo de atendimento'
    ],
    link: '/profissionais-da-beleza'
  }
];

export const HomePage: React.FC = () => {
  const { openModal } = useDiagnosticModal();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const [activeNiche, setActiveNiche] = useState<string>('advogados');

  const selectedNicheData = NICHES_DATA.find((n) => n.id === activeNiche) || NICHES_DATA[0];

  const scrollToProtocol = () => {
    const el = document.getElementById('check-up');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1C1917] selection:bg-[#1E3A2B] selection:text-white relative">

      {/* O fio da tecelã: uma linha que se tece enquanto o leitor desce e liga as seções */}
      <div aria-hidden className="hidden lg:block fixed left-6 top-0 h-screen w-px bg-[#E5E0D8] z-10 pointer-events-none">
        <motion.div className="w-px h-full bg-[#1E3A2B] origin-top" style={{ scaleY: scrollYProgress }} />
      </div>
      
      {/* ============================================================ */}
      {/* DOBRA 1: HERO MONUMENTAL 100% EDITORIAL & LIMPO              */}
      {/* ============================================================ */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          
          {/* Título Imponente Centralizado */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#1C1917] leading-[1.08] max-w-4xl mx-auto">
            Seu financeiro precisa de <span className="italic font-normal text-[#1E3A2B]">comando executivo</span>, não de improviso operacional.
          </h1>

          {/* Manifesto / Subtítulo */}
          <p className="text-lg sm:text-2xl text-[#4A443E] max-w-3xl mx-auto font-light leading-relaxed">
            Ajudamos empresas a organizar as finanças, entender os resultados e decidir com informação confiável. Rotina financeira, contabilidade e direção estratégica sob o mesmo teto.
          </p>

          {/* Botões de Ação Centralizados */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => openModal()}
              size="lg"
              className="w-full sm:w-auto bg-[#1C1917] hover:bg-[#1E3A2B] text-[#F9F7F2] px-8 py-7 text-sm font-semibold tracking-wide rounded-none border border-[#1C1917] transition-all duration-300 flex items-center justify-center gap-3 group shadow-xs cursor-pointer"
            >
              <span>Agendar Diagnóstico (60 min · R$ 350)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>

            <button
              type="button"
              onClick={scrollToProtocol}
              className="w-full sm:w-auto px-6 py-4 text-sm font-medium text-[#4A443E] hover:text-[#1C1917] transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-[#E5E0D8] cursor-pointer"
            >
              <span>Fazer o check-up (2 min)</span>
              <span className="text-[#8C8275]">↓</span>
            </button>
          </div>

        </div>
      </section>

      <FinancialCheckup />

      {/* ============================================================ */}
      {/* DOBRA 2: O ENSAIO DOS DOIS MODELOS (O FIM DA FRAGMENTAÇÃO)   */}
      {/* ============================================================ */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto">
          
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
              O Ensaio dos Dois Modelos
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight mt-3 leading-tight">
              Por que a gestão financeira fragmentada sangra as empresas?
            </h2>
            <p className="text-[#666057] text-base font-light mt-4 leading-relaxed">
              A maioria das empresas de serviços não quebra por falta de vendas ou de competência técnica. Quebram pelo isolamento entre quem movimenta o dinheiro, quem mede os impostos e quem decide o futuro.
            </p>
          </div>

          {/* Livro Aberto / Tabela de Ledger Comparativa */}
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E5E0D8] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E5E0D8]">
            
            {/* Lado Esquerdo: A Fragmentação Comum */}
            <div className="p-8 sm:p-12 space-y-8 bg-[#FBF9F5]">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                <span className="text-xs uppercase tracking-widest font-bold text-[#8C3A3A]">
                  O Cenário Fragmentado Tradicional
                </span>
                <span className="text-xs text-[#8C3A3A] font-mono">01 / VULNERABILIDADE</span>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Cegueira Operacional & Conciliação Tardia</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Extratos bancários conciliados com semanas de atraso. O sócio nunca sabe o saldo real disponível e descobre rombos apenas quando o caixa fica negativo.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Contabilidade de Balcão e Distante</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Um contador que se limita a emitir guias no fim do mês sem entender o modelo de negócio, repassando relatórios burocráticos sem valor estratégico.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Mistura Crônica entre PF e PJ</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Despesas particulares pagas diretamente pela conta da empresa, gerando insegurança societária, ausência de pró-labore fixo e risco fiscal perante a Receita.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Decisões Guiadas por Intuição</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Contratações, precificação e retiradas definidas sem orçamento prévio ou modelagem de cenários, transformando cada mês em uma aposta incerta.
                  </p>
                </div>
              </div>
            </div>

            {/* Lado Direito: A Sinergia Integrada OECO */}
            <div className="p-8 sm:p-12 space-y-8 bg-white">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                <span className="text-xs uppercase tracking-widest font-bold text-[#1E3A2B]">
                  O Modelo Integrado OECO
                </span>
                <span className="text-xs text-[#1E3A2B] font-mono">02 / GOVERNANÇA</span>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Esteira Diária de Caixa Rigorosa</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Conciliação bancária em rotina fixa (com a meta de chegar à diária), contas a pagar agendadas sem poder de saque e emissão rápida de notas fiscais sem gargalos.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Contabilidade Alimentada pela Rotina</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    A contabilidade recebe o mês fechado e organizado até o 10º dia útil. Demonstrações com rigor técnico e distribuição de lucros aos sócios com respaldo contábil.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Separação Estrita de Patrimônio</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Pró-labore fixo e transparente para os sócios. O caixa da empresa permanece protegido para reinvestimento e capital de giro sustentável.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#1C1917]">Diretoria de C-Level & Comitê Mensal</h3>
                  <p className="text-sm text-[#666057] leading-relaxed">
                    Orçamento dinâmico para os próximos 12 meses e reuniões mensais com os sócios para analisar margens, rentabilidade e direcionar a expansão.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 3: A TRÍADE OECO (OS TRÊS CAPÍTULOS DE SERVIÇO)       */}
      {/* ============================================================ */}
      <section id="protocolo-triade" className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8] bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
              A Arquitetura de Soluções
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight mt-3">
              Três frentes de atuação sob a mesma governança
            </h2>
            <p className="text-[#666057] text-base font-light mt-4 leading-relaxed">
              Estruturamos sua empresa em três pilares complementares. Cada capítulo resolve uma camada da sua estrutura financeira, da rotina diária ao conselho de sócios. Os valores são de partida: o preço final é definido depois do diagnóstico.
            </p>
          </div>

          {/* Grid dos 3 Capítulos com Borda de Livro-Razão */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E5E0D8] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E5E0D8]">
            
            {/* Capítulo I: BPO Financeiro */}
            <div className="p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <span className="font-serif text-2xl font-normal text-[#1C1917]">Capítulo I</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] bg-[#EBF0EC] px-2.5 py-1">
                    Operação Diária
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#1C1917] font-normal">
                    BPO Financeiro
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#78716C] font-semibold mt-1">
                    Terceirização da Esteira Operacional
                  </p>
                  <p className="font-serif text-lg text-[#1E3A2B] mt-3">
                    a partir de R$ 700/mês
                  </p>
                </div>

                <p className="text-xs text-[#666057] leading-relaxed">
                  Assumimos a rotina financeira diária do seu negócio para libertar seu tempo executivo e garantir precisão cirúrgica de saldo:
                </p>

                <ul className="space-y-3 text-xs text-[#332F2B]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Emissão de Notas Fiscais:</strong> emissão ágil de NFS-e sem erros e em conformidade tributária.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Conciliação bancária:</strong> extratos, cartões e contas conferidos em rotina fixa, rumo à conciliação diária.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Contas a Pagar seguro:</strong> agendamento bancário sem poder de assinatura ou saque.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Cobrança preventiva:</strong> gestão do contas a receber e redução da inadimplência.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => navigate('/bpo-financeiro')}
                  className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#1C1917] hover:bg-[#F9F7F2] border border-[#E5E0D8] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Ver Detalhes do BPO</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Capítulo II: Inteligência Contábil */}
            <div className="p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-[#FAF8F5]">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <span className="font-serif text-2xl font-normal text-[#1C1917]">Capítulo II</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] bg-[#EBF0EC] px-2.5 py-1">
                    Conformidade & Fisco
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#1C1917] font-normal">
                    Inteligência Contábil
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#78716C] font-semibold mt-1">
                    Demonstrações com Extremo Rigor Técnico
                  </p>
                  <p className="font-serif text-lg text-[#1E3A2B] mt-3">
                    em combo com o BPO, a partir de R$ 1.300/mês
                  </p>
                </div>

                <p className="text-xs text-[#666057] leading-relaxed">
                  Conformidade fiscal proativa focada na verdade econômica dos fatos e na proteção patrimonial dos sócios:
                </p>

                <ul className="space-y-3 text-xs text-[#332F2B]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Demonstrações contábeis auditáveis:</strong> Balanço Patrimonial e DRE que refletem a margem real.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Distribuição de lucros:</strong> respaldo contábil para as retiradas dos sócios.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Engenharia tributária do Fator R:</strong> redução legal de alíquotas com base na folha.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Integração com o BPO:</strong> mês fechado e organizado até o 10º dia útil.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#1C1917] hover:bg-[#F9F7F2] border border-[#E5E0D8] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Avaliar Inteligência Contábil</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Capítulo III: CFO as a Service */}
            <div className="p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <span className="font-serif text-2xl font-normal text-[#1C1917]">Capítulo III</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] bg-[#EBF0EC] px-2.5 py-1">
                    C-Level Executivo
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#1C1917] font-normal">
                    CFO as a Service
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#78716C] font-semibold mt-1">
                    Diretoria Financeira Estratégica
                  </p>
                  <p className="font-serif text-lg text-[#1E3A2B] mt-3">
                    a partir de R$ 3.000/mês
                  </p>
                </div>

                <p className="text-xs text-[#666057] leading-relaxed">
                  Sofisticação estratégica e governança executiva de grandes corporações ao alcance do seu negócio:
                </p>

                <ul className="space-y-3 text-xs text-[#332F2B]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Planejamento orçamentário anual:</strong> metas de receita, despesas e forecast contínuo.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Comitê executivo mensal:</strong> reunião formal com os sócios para cobrança e decisões.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Modelagem de cenários e valuation:</strong> previsibilidade de crescimento e sensibilidade de margem.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-3.5 h-3.5 text-[#1E3A2B] shrink-0 mt-0.5" />
                    <span><strong>Dossiês para bancos & fundos:</strong> preparação para captação e redução de taxas bancárias.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#1C1917] hover:bg-[#F9F7F2] border border-[#E5E0D8] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Conhecer CFO as a Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 4: ÍNDICE SETORIAL INTERATIVO (5 NICHOS EM ORDEM)     */}
      {/* ============================================================ */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto">
          
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
              Índice Setorial
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight mt-3">
              Soluções desenhadas para a realidade do seu segmento
            </h2>
            <p className="text-[#666057] text-base font-light mt-4 leading-relaxed">
              Não acreditamos em soluções genéricas de gaveta. Entendemos as particularidades tributárias, os ciclos de faturamento e as dores específicas de cada mercado de serviços.
            </p>
          </div>

          {/* Ledger Master/Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E0D8] bg-white">
            
            {/* Coluna 1: Lista Seletora (Master) */}
            <div className="lg:col-span-5 divide-y divide-[#E5E0D8] border-b lg:border-b-0 lg:border-r border-[#E5E0D8]">
              {NICHES_DATA.map((niche) => {
                const isSelected = niche.id === activeNiche;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    onClick={() => setActiveNiche(niche.id)}
                    className={`w-full text-left p-6 sm:p-7 transition-all flex items-start justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#F9F7F2]'
                        : 'bg-white hover:bg-[#F9F7F2] text-[#1C1917]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#B89758]' : 'text-[#78716C]'}`}>
                          {niche.number}
                        </span>
                        <h4 className="font-serif text-lg font-normal tracking-tight">
                          {niche.title}
                        </h4>
                      </div>
                      <p className={`text-xs leading-normal line-clamp-1 ${isSelected ? 'text-[#D6D0C7]' : 'text-[#78716C]'}`}>
                        {niche.tagline}
                      </p>
                    </div>

                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition-transform ${isSelected ? 'text-[#B89758] translate-x-1' : 'text-[#A8A29E]'}`} />
                  </button>
                );
              })}
            </div>

            {/* Coluna 2: Detalhe Editorial do Nicho Selecionado (Detail) */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8 bg-white min-h-[460px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNicheData.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                    <span className="text-xs uppercase font-mono tracking-widest text-[#78716C]">
                      PROVEDORIA SETORIAL • OECO
                    </span>
                    <span className="text-xs font-mono font-bold text-[#1E3A2B]">
                      {selectedNicheData.number} / 05
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal">
                      {selectedNicheData.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#1E3A2B] font-semibold mt-1">
                      {selectedNicheData.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-[#4A443E] font-light leading-relaxed">
                    {selectedNicheData.summary}
                  </p>

                  <div className="space-y-3 pt-2">
                    <span className="text-xs uppercase tracking-widest text-[#78716C] font-semibold block">
                      Entregáveis Estruturais no Nicho:
                    </span>
                    <ul className="space-y-2.5">
                      {selectedNicheData.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#2A2624]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A2B] shrink-0 mt-1.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 border-t border-[#E5E0D8] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#1E3A2B] hover:text-[#14281D] cursor-pointer"
                >
                  <span>Solicitar Diagnóstico para este setor</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 5: A LINHA DO FUNDADOR (PERFIL EDITORIAL HUMANO & SÓBRIO) */}
      {/* ============================================================ */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8] bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Foto de Retrato Autêntica (Col 5) */}
            <div className="lg:col-span-5">
              <div className="border border-[#E5E0D8] bg-white p-3 sm:p-4 shadow-sm">
                <div className="aspect-3/4 overflow-hidden bg-[#ECE8E0]">
                  <img
                    src="/images/calm-sofa.jpg"
                    alt="Matheus Marques • Fundador da OECO"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Trajetória & Visão Editorial (Col 7) */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
                  Liderança & Direção
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight">
                  Matheus Marques
                </h2>
                <p className="text-xs uppercase tracking-wider text-[#78716C] font-semibold">
                  Fundador da OECO • Mestre em Ciências Contábeis (UFRJ) • CRC Ativo
                </p>
              </div>

              {/* Citação Pessoal */}
              <blockquote className="border-l-2 border-[#1E3A2B] pl-5 py-1">
                <p className="font-serif text-lg sm:text-xl text-[#2B2523] italic leading-relaxed font-normal">
                  "O empresário de serviços não precisa de relatórios contábeis frios de fim de mês. Ele precisa de alguém experiente que olhe nos olhos, diga a verdade sobre os números e proteja o patrimônio construído."
                </p>
              </blockquote>

              <p className="text-sm text-[#57524C] font-light leading-relaxed">
                Mestre em Ciências Contábeis pela UFRJ. Combina a formação analítica de elite com a vivência prática executiva no comando de operações reais, garantindo atendimento consultivo direto e tomada de decisão fundamentada em dados.
              </p>

              {/* Linha de Trajetória / Credenciais em 3 Blocos */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E0D8] text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] block">
                    Padrão Global
                  </span>
                  <strong className="text-[#1C1917] block font-semibold">Carta (EUA)</strong>
                  <span className="text-[#78716C] block leading-snug">Auditoria e reconstrução do histórico financeiro de fundos de investimento.</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] block">
                    Prova de Execução
                  </span>
                  <strong className="text-[#1C1917] block font-semibold">Lemobs</strong>
                  <span className="text-[#78716C] block leading-snug">Estruturação financeira e governança escalável.</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1E3A2B] block">
                    Grande Porte
                  </span>
                  <strong className="text-[#1C1917] block font-semibold">Furnas</strong>
                  <span className="text-[#78716C] block leading-snug">Demonstrações contábeis e rigor de auditoria.</span>
                </div>
              </div>

              {/* Canais de Contato Direto */}
              <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-6 text-xs text-[#57524C]">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#1E3A2B]" />
                  <span>(21) 97341-3967</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#1E3A2B]" />
                  <span>marques@oecofs.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5 text-[#1E3A2B]" />
                  <span>@cfomarques</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* DOBRA 7: CTA FINAL — O PROTOCOLO DO DIAGNÓSTICO             */}
      {/* ============================================================ */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-12 bg-[#1C1917] text-[#F9F7F2]">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B89758]">
              O Ponto de Partida Obrigatório
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.12]">
              Nenhum tratamento é prescrito antes de um exame clínico detalhado.
            </h2>
            <p className="text-base sm:text-lg text-[#D6D0C7] max-w-2xl mx-auto font-light leading-relaxed">
              Na OECO, nenhum serviço é contratado sem o Diagnóstico Financeiro de 60 minutos (R$ 350, abatidos se você contratar em até 15 dias). Analisamos o seu fluxo de caixa, a conformidade fiscal e os processos antes de recomendar qualquer solução.
            </p>
          </div>

          {/* Como funciona o diagnóstico */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left border-y border-[#38332E] py-8 text-xs text-[#D6D0C7]">
            <div className="space-y-1 p-2">
              <span className="font-mono text-[#B89758] block font-bold">FASE 1</span>
              <strong className="text-white block">Antes da Sessão</strong>
              <span>Você responde algumas perguntas e nos envia os documentos que pedirmos.</span>
            </div>
            <div className="space-y-1 p-2">
              <span className="font-mono text-[#B89758] block font-bold">FASE 2</span>
              <strong className="text-white block">Sessão de 60 Minutos</strong>
              <span>Rotina financeira, custos, margem real e enquadramento fiscal, com os seus números.</span>
            </div>
            <div className="space-y-1 p-2">
              <span className="font-mono text-[#B89758] block font-bold">FASE 3</span>
              <strong className="text-white block">Resultados e Proposta</strong>
              <span>Em até 7 dias, uma reunião com o que encontramos e a proposta para o seu porte e mercado.</span>
            </div>
          </div>

          <div className="pt-2">
            <Button
              onClick={() => openModal()}
              size="lg"
              className="bg-[#1E3A2B] hover:bg-[#2A4D3B] text-white px-10 py-7 text-sm font-semibold tracking-wide rounded-none border border-[#1E3A2B] transition-all duration-300 flex items-center justify-center gap-3 mx-auto cursor-pointer shadow-lg"
            >
              <span>Agendar Diagnóstico Financeiro (R$ 350)</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <p className="text-[11px] text-[#A8A29E] mt-3">
              Reunião executiva online conduzida diretamente pela nossa liderança.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
