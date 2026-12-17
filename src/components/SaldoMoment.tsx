import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

// Momento 1 da Home: o saldo da conta se desfaz até o que é do escritório de verdade.
const START = 84000;
const LINES = [
  { label: 'Alvará a repassar ao cliente', value: 42000 },
  { label: 'Impostos do mês', value: 9000 },
  { label: 'Contas e salários até o fim do mês', value: 17000 },
];
const END = LINES.reduce((rest, l) => rest - l.value, START);

const brl = (n: number) => `R$ ${Math.round(n).toLocaleString('pt-BR')}`;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const SaldoMoment: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  // com movimento reduzido, mostra direto o resultado final
  const [shown, setShown] = useState(still ? LINES.length : 0);
  const [total, setTotal] = useState(still ? END : START);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (still) { setShown(LINES.length); setTotal(END); return; }
    if (!inView) return;
    let stopped = false;
    let stop = () => {};
    setShown(0);
    setTotal(START);
    (async () => {
      await wait(500);
      let current = START;
      for (let i = 0; i < LINES.length; i++) {
        if (stopped) return;
        setShown(i + 1);
        const to = current - LINES[i].value;
        await new Promise<void>((done) => {
          const c = animate(current, to, { duration: 1, ease: 'easeOut', onUpdate: setTotal, onComplete: () => done() });
          stop = () => { c.stop(); done(); };
        });
        current = to;
        await wait(450);
      }
    })();
    return () => { stopped = true; stop(); };
  }, [inView, still, run]);

  const done = shown === LINES.length && Math.round(total) === END;

  return (
    <div ref={ref} className="mt-12 rounded-3xl border border-[#E5E0D8] bg-white p-6 sm:p-10 shadow-[0_24px_60px_-32px_rgba(28,25,23,0.35)]">
      <p className="text-xs uppercase tracking-[0.2em] text-[#8C8275]">Exemplo ilustrativo</p>

      <p className="sr-only">Saldo na conta: R$ 84.000. Do escritório, de verdade: R$ 16.000.</p>
      <div aria-hidden className="mt-6">
        <p className={`text-sm uppercase tracking-[0.16em] font-bold transition-colors duration-500 ${done ? 'text-[#1E3A2B]' : 'text-[#5F5850]'}`}>
          {done ? 'Do escritório, de verdade' : 'Saldo na conta'}
        </p>
        <p className={`font-serif text-6xl sm:text-8xl tracking-tight tabular-nums mt-2 transition-colors duration-500 ${done ? 'text-[#1E3A2B]' : 'text-[#1C1917]'}`}>
          {brl(total)}
        </p>
      </div>

      <ul className="mt-8 border-t border-[#E5E0D8] font-mono text-sm sm:text-base">
        {LINES.map((l, i) => (
          <motion.li
            key={l.label}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0.3, x: i < shown ? 0 : 6 }}
            transition={{ duration: 0.4 }}
            className="flex justify-between gap-4 py-4 border-b border-[#E5E0D8] text-[#4A443E]"
          >
            <span>{l.label}</span>
            <span className="shrink-0">− {brl(l.value)}</span>
          </motion.li>
        ))}
      </ul>

      {!still && (
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          disabled={!done}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-[#5F5850] hover:text-[#1C1917] disabled:opacity-0 transition-opacity cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Ver de novo
        </button>
      )}
    </div>
  );
};
