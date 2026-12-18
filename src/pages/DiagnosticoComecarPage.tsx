import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { primaryBtn, secondaryBtn } from '@/components/PageBlocks';
import { buildWhatsAppLink } from '@/utils/whatsapp';

// Pré-diagnóstico: o filtro antes da compra do diagnóstico.
// shortcut: por enquanto termina no WhatsApp; troca para o pagamento (Mercado Pago) na Fase B.

const QUESTIONS = [
  {
    id: 'negocio',
    text: 'Que tipo de negócio você tem?',
    options: ['Escritório de advocacia', 'Advogado autônomo', 'Empresa de serviços', 'Clínica ou saúde', 'Comércio', 'Outro'],
  },
  {
    id: 'faturamento',
    text: 'Quanto entra por mês, em média?',
    options: ['Ainda não faturo', 'Até R$ 20 mil', 'R$ 20 a 50 mil', 'R$ 50 a 150 mil', 'R$ 150 a 250 mil', 'R$ 250 a 400 mil', 'R$ 400 a 600 mil', 'Acima de R$ 600 mil'],
  },
  {
    id: 'quem',
    text: 'Quem cuida do financeiro hoje?',
    options: ['Eu mesmo', 'Alguém da equipe', 'Meu contador', 'Uma empresa de BPO', 'Ninguém'],
  },
  {
    id: 'dor',
    text: 'O que mais incomoda?',
    options: [
      'Não sei se tenho lucro',
      'O caixa aperta',
      'Falta tempo para cuidar do financeiro',
      'Não sei quanto cobrar',
      'Não consigo prever o caixa',
      'A empresa cresce sem controle',
    ],
  },
];
const STARTING = 'Ainda não faturo';

const input =
  'w-full min-h-12 rounded-2xl border border-[#E5E0D8] bg-white px-4 py-3 text-[#1C1917] focus:outline-none focus:border-[#1E3A2B] focus:ring-2 focus:ring-[#1E3A2B]/15';

export const DiagnosticoComecarPage: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startNudge, setStartNudge] = useState(false);
  const [contact, setContact] = useState({ nome: '', empresa: '', email: '', whatsapp: '' });

  const current = QUESTIONS[step];
  const onContact = step === QUESTIONS.length;

  const choose = (option: string) => {
    setAnswers({ ...answers, [current.id]: option });
    if (option === STARTING) setStartNudge(true);
    else setStep(step + 1);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      '*Pré-diagnóstico OECO*',
      `Nome: ${contact.nome}`,
      `Empresa: ${contact.empresa}`,
      `E-mail: ${contact.email}`,
      `WhatsApp: ${contact.whatsapp}`,
      ...QUESTIONS.map((q) => `${q.text} ${answers[q.id]}`),
      '',
      'Olá! Quero fazer o diagnóstico financeiro da OECO.',
    ].join('\n');
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="min-h-screen pt-36 pb-24 px-4 sm:px-6 bg-[#F4F1EA]">
      <div className="max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#1E3A2B] text-center">Diagnóstico financeiro</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-center text-[#1C1917] mt-3 tracking-tight">Conte um pouco da sua empresa</h1>

        {/* o fio: progresso */}
        <div className="relative h-px bg-[#E5E0D8] my-10" aria-hidden>
          <div className="absolute left-0 top-0 h-px bg-[#1E3A2B] transition-all duration-500" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
        </div>

        <div className="rounded-3xl bg-[#F9F7F2] border border-[#E5E0D8] p-6 sm:p-12 shadow-[0_24px_60px_-32px_rgba(28,25,23,0.3)]">
          {startNudge && (
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] leading-snug">Está começando? O OECO Start pode ser o primeiro passo</h2>
              <p className="text-[#4A443E] mt-4 leading-relaxed">
                Por R$ 97 por mês, ele organiza notas, recebimentos e contas desde o primeiro cliente. Quando a empresa crescer, o diagnóstico mostra o próximo passo.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/servicos" className={primaryBtn}>Conhecer o OECO Start</Link>
                <button type="button" onClick={() => { setStartNudge(false); setStep(step + 1); }} className={secondaryBtn}>
                  Seguir com o diagnóstico
                </button>
              </div>
            </div>
          )}

          {!startNudge && current && (
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5850] mb-3">Pergunta {step + 1} de {QUESTIONS.length}</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] leading-snug mb-8">{current.text}</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {current.options.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => choose(o)}
                    className={`text-left min-h-14 px-5 py-4 rounded-2xl border transition-colors cursor-pointer ${
                      answers[current.id] === o ? 'border-[#1E3A2B] bg-white' : 'border-[#E5E0D8] hover:border-[#1E3A2B] hover:bg-white'
                    } text-[#1C1917]`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!startNudge && onContact && (
            <form onSubmit={submit} className="space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] leading-snug">Para onde enviamos os próximos passos?</h2>
              {([
                ['nome', 'Seu nome', 'text', 'name'],
                ['empresa', 'Empresa ou escritório', 'text', 'organization'],
                ['email', 'E-mail', 'email', 'email'],
                ['whatsapp', 'WhatsApp com DDD', 'tel', 'tel'],
              ] as const).map(([key, label, type, auto]) => (
                <label key={key} className="block">
                  <span className="block text-sm font-medium text-[#1C1917] mb-1.5">{label}</span>
                  <input
                    required
                    type={type}
                    autoComplete={auto}
                    value={contact[key]}
                    onChange={(e) => setContact({ ...contact, [key]: e.target.value })}
                    className={input}
                  />
                </label>
              ))}
              <button type="submit" className={`${primaryBtn} w-full mt-4`}>
                Quero meu diagnóstico
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs font-medium text-[#4A443E] text-center">Seus dados são usados só para o diagnóstico, conforme a LGPD.</p>
            </form>
          )}

          {(step > 0 || startNudge) && (
            <button
              type="button"
              onClick={() => (startNudge ? setStartNudge(false) : setStep(step - 1))}
              className="mt-8 min-h-11 text-sm font-medium text-[#5F5850] hover:text-[#1C1917] inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
