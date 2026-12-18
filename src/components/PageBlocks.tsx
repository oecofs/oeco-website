import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useDiagnosticModal } from '@/context/DiagnosticModalContext';

// Peças usadas na Home e na página de serviços.

export const section = 'py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-b border-[#E5E0D8]';
export const h2 = 'font-serif text-3xl sm:text-5xl font-normal text-[#1C1917] tracking-tight leading-tight';
export const primaryBtn =
  'inline-flex items-center justify-center gap-3 min-h-14 px-8 py-4 rounded-full bg-[#1E3A2B] hover:bg-[#14281D] text-[#F9F7F2] text-base font-semibold shadow-[0_10px_30px_-12px_rgba(30,58,43,0.6)] transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer group';
export const secondaryBtn =
  'inline-flex items-center justify-center gap-3 min-h-14 px-8 py-4 rounded-full border border-[#1C1917]/25 hover:border-[#1C1917] text-[#1C1917] text-base font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer';
export const card = 'rounded-3xl border border-[#E5E0D8] bg-white';
export const photoFrame = 'aspect-4/5 overflow-hidden rounded-[2rem] bg-[#ECE8E0]';
export const photo = 'w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]';

const METHOD = [
  ['Reconhecer a árvore', 'Antes do contrato', 'No diagnóstico, entendemos como o escritório recebe, paga e decide, e entregamos o laudo com a proposta.'],
  ['Aproximar as folhas', 'Dias 1 a 30', 'Acessos, permissões bancárias e alinhamento com o seu contador. Quem aprova os pagamentos é você.'],
  ['Tecer', 'Dias 30 a 60', 'A rotina começa a rodar. Em até 45 dias, você recebe o primeiro relatório financeiro confiável para decidir.'],
  ['Proteger o ninho', 'Todo mês', 'Fechamento até o dia 15 e uma reunião de 30 minutos: o que mudou, por quê e o que decidir.'],
];

export const MetodoOeco: React.FC = () => (
  <section className={`${section} bg-[#F4F1EA]`}>
    <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-5">
        <h2 className={h2}>O Método OECO</h2>
        <p className="text-lg text-[#4A443E] leading-relaxed mt-6">
          A formiga tecelã constrói o ninho juntando folhas vivas, sem derrubar a árvore. Trabalhamos do mesmo jeito: com o que o seu escritório já tem.
        </p>
      </div>
      <ol className="lg:col-span-7 space-y-4">
        {METHOD.map(([name, when, text], i) => (
          <li key={name} className="rounded-3xl bg-[#F9F7F2] border border-[#E5E0D8] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B]">
              {i + 1} · {when}
            </p>
            <h3 className="font-serif text-2xl text-[#1C1917] mt-2">{name}</h3>
            <p className="text-[#4A443E] mt-2 leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const FaqList: React.FC<{ items: string[][] }> = ({ items }) => (
  <section id="duvidas" className={`${section} bg-[#F4F1EA]`}>
    <div className="max-w-3xl mx-auto">
      <h2 className={h2}>Perguntas frequentes</h2>
      <div className="mt-12 border-t border-[#E5E0D8]">
        {items.map(([q, a]) => (
          <details key={q} className="group border-b border-[#E5E0D8]">
            <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="font-serif text-xl text-[#1C1917]">{q}</h3>
              <Plus aria-hidden className="w-5 h-5 mt-1 shrink-0 text-[#1E3A2B] transition-transform group-open:rotate-45" />
            </summary>
            <p className="pb-6 text-[#4A443E] leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const DIAGNOSTICO_STEPS = [
  ['Você responde 18 perguntas', 'Pela internet, em uns 10 minutos. Elas mostram como você se relaciona com os números.'],
  ['Uma conversa de 60 minutos', 'Entendemos a rotina do dinheiro no escritório e pedimos os documentos para a análise.'],
  ['O laudo e a proposta', 'Com os documentos em mãos, uma conversa de 20 minutos para entregar o laudo e a proposta feita para o seu caso.'],
];

// Chamada principal do site: fica antes das perguntas frequentes, que costumam ser o fim da leitura.
export const DiagnosticoCta: React.FC = () => {
  const { openModal } = useDiagnosticModal();
  const actions = (
    <div className="flex flex-col items-center gap-4 sm:items-start">
      <button
        type="button"
        onClick={() => openModal()}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-16 px-6 sm:px-10 py-5 rounded-full bg-[#F9F7F2] hover:bg-white text-[#1E3A2B] text-base sm:text-lg font-semibold shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer group"
      >
        Agendar meu diagnóstico
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
      <Link to="/#check-up" className="min-h-11 inline-flex items-center px-2 text-center text-[#E8E2D6] hover:text-white underline underline-offset-4 decoration-[#D9BE85]/60">
        Prefere começar pelo check-up de 2 minutos?
      </Link>
    </div>
  );
  return (
    <section id="chamada-diagnostico" className="py-24 md:py-32 px-5 sm:px-6 lg:px-12 bg-[#1E3A2B] text-[#F9F7F2]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <h2 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight leading-[1.02] text-white">
            Descubra onde o lucro do seu escritório <span className="italic text-[#D9BE85]">escapa</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#E8E2D6] leading-relaxed mt-8">
            No diagnóstico financeiro, a OECO olha os números reais do seu escritório antes de propor qualquer serviço. Você sai com um retrato claro de para onde o dinheiro está indo e do que fazer primeiro.
          </p>
          <div className="mt-10">{actions}</div>
        </div>
        <ol className="lg:col-span-6 relative rounded-3xl bg-[#14281D] p-8 sm:p-10">
          {/* o fio da tecelã ligando os passos */}
          {DIAGNOSTICO_STEPS.map(([t, d], i) => (
            <li key={t} className="relative flex gap-5 pb-9 last:pb-0">
              {i < DIAGNOSTICO_STEPS.length - 1 && <span aria-hidden className="absolute left-[19px] top-10 bottom-0 w-px bg-[#D9BE85]/50" />}
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BE85] bg-[#14281D] font-serif text-lg text-[#D9BE85]">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <p className="font-serif text-xl sm:text-2xl text-white">{t}</p>
                <p className="text-[#E8E2D6] mt-2 leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* no celular os passos ficam abaixo do botão: repete a chamada depois deles */}
        <div className="lg:hidden">{actions}</div>
      </div>
    </section>
  );
};
