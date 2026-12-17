import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { section, h2, primaryBtn, photo, photoFrame, MetodoOeco, FaqList, DiagnosticoCta } from '@/components/PageBlocks';

const SERVICES = [
  { name: 'BPO Financeiro', role: 'Para enxergar e organizar', items: ['Os números do mês claros', 'Onde o lucro escapa', 'Quanto você pode retirar'] },
  { name: 'CFO as a Service', role: 'Para decidir e crescer', items: ['Quanto cobrar e quanto a empresa vale', 'Metas e indicadores todo mês', 'Números prontos para sócios e investidores'] },
];

const FAQ = [
  ['Posso contratar só um dos serviços?', 'Sim. Você pode contratar o BPO Financeiro, o CFO as a Service ou os dois juntos. O diagnóstico mostra o que faz sentido para o seu escritório.'],
  ['Quanto custa cada serviço?', 'O OECO Start custa R$ 97 por mês. O BPO Financeiro e o CFO as a Service têm o valor definido depois do diagnóstico.'],
  ['Em quanto tempo vejo o primeiro resultado?', 'Em até 45 dias do início, você recebe o primeiro relatório financeiro confiável para decidir. Depois, o fechamento do mês sai até o dia 15.'],
  ['O OECO Start puxa os processos do tribunal sozinho?', 'Não. Hoje você cadastra cada processo no sistema, e ele acompanha e calcula os valores de cada um.'],
];

export const ServicesPage: React.FC = () => {
  const { openModal } = useDiagnosticModal();

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1C1917]">
      <section className="pt-32 pb-16 md:pt-44 md:pb-20 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl sm:text-6xl font-normal tracking-tight leading-[1.05]">Conheça nossos serviços</h1>
          <p className="text-lg sm:text-xl text-[#4A443E] leading-relaxed mt-6 max-w-2xl mx-auto">
            BPO Financeiro, CFO as a Service e o sistema OECO Start, todos com o Método OECO.
          </p>
        </div>
      </section>

      {/* DOIS JEITOS DE TRABALHAR */}
      <section className={section}>
        <div className="max-w-6xl mx-auto">
          <h2 className={h2}>Dois jeitos de trabalhar com a OECO</h2>
          <div className="mt-12 grid lg:grid-cols-12 gap-6">
            <div className={`lg:col-span-4 ${photoFrame}`}>
              <img src="/images/ensaio/matheus-janela.jpg" alt="Matheus Marques olhando pela janela do escritório" loading="lazy" className={photo} />
            </div>
            {SERVICES.map((s) => (
              <div key={s.name} className="lg:col-span-4 rounded-3xl border border-[#E5E0D8] bg-white p-8 flex flex-col">
                <h3 className="font-serif text-3xl text-[#1C1917]">{s.name}</h3>
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B] mt-3">{s.role}</p>
                <ul className="mt-8 space-y-4 flex-1">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[#332F2B]">
                      <span aria-hidden className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1E3A2B] shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
                {s.name === 'BPO Financeiro' ? (
                  <Link to="/bpo-financeiro" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2B] hover:underline underline-offset-4">
                    Conhecer o BPO Financeiro <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  // shortcut: ainda não existe /cfo-as-a-service; trocar por Link quando a página existir
                  <button type="button" onClick={() => openModal()} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2B] hover:underline underline-offset-4 cursor-pointer text-left">
                    Conversar sobre o CFO no diagnóstico <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-lg text-[#4A443E] leading-relaxed">
            Cada escritório recebe, paga e cresce de um jeito. Por isso o serviço é montado a partir do diagnóstico, e o valor é definido junto com você: um dos dois, ou os dois juntos.
          </p>
        </div>
      </section>

      <MetodoOeco />

      {/* OECO START */}
      <section id="oeco-start" className={`${section} scroll-mt-24`}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <h2 className={h2}>OECO Start: organizado desde o primeiro cliente</h2>
            <p className="text-lg text-[#4A443E] leading-relaxed">
              Para o advogado em início de carreira, o financeiro do escritório num sistema só:
            </p>
            <ul className="space-y-4 text-[#332F2B]">
              {[
                ['Contas a pagar e a receber', ', conciliação bancária e emissão de nota fiscal.'],
                ['Relatórios e indicadores financeiros', ', gerados e acompanhados no sistema.'],
                ['Seus processos:', ' você cadastra cada processo e o sistema acompanha e calcula os valores dele.'],
              ].map(([b, rest]) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1E3A2B] shrink-0" />
                  <span><strong className="font-semibold">{b}</strong>{rest}</span>
                </li>
              ))}
            </ul>
            <p className="font-serif text-3xl text-[#1E3A2B]">R$ 97 por mês</p>
            <a
              href={buildWhatsAppLink('Olá! Vi o OECO Start no site e gostaria de conhecer o sistema.')}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryBtn}
            >
              Conhecer o OECO Start
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className={`lg:col-span-5 order-1 lg:order-2 ${photoFrame}`}>
            <img src="/images/ensaio/matheus-notebook-oeco.jpg" alt="Notebook com o sistema OECO aberto" loading="lazy" className={photo} />
          </div>
        </div>
      </section>

      <DiagnosticoCta />

      <FaqList items={FAQ} />
    </div>
  );
};
