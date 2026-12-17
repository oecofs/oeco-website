import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// O fio da tecelã costurando a passagem entre duas seções.
// Fica sobre a divisa, dentro do espaço vazio das seções, e nunca sobre texto.
// "ltr"/"rtl": atravessa a tela num sentido ou no outro. "knot": os dois fios se encontram e dão o nó.
type Kind = 'ltr' | 'rtl' | 'knot';

// "rtl" usa os mesmos fios espelhados, então também se desenha a partir da borda direita.
const STRANDS: Record<'cross' | 'knot', [string, string]> = {
  cross: ['M-20 12 C 220 12, 320 88, 520 58 S 820 18, 1020 88', 'M-20 42 C 220 98, 320 8, 520 48 S 820 98, 1020 62'],
  knot: ['M-20 30 C 280 30, 400 80, 500 60', 'M1020 30 C 720 30, 600 80, 500 60'],
};

export const ThreadStitch: React.FC<{ kind: Kind }> = ({ kind }) => {
  const still = useReducedMotion();
  // o fio se costura sozinho, no seu tempo, assim que entra no quarto de baixo da tela
  const draw = (delay: number) => ({
    initial: { pathLength: still ? 1 : 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: '0px 0px -20% 0px' },
    transition: { duration: 1.4, delay, ease: 'easeInOut' as const },
  });
  const [green, gold] = STRANDS[kind === 'knot' ? 'knot' : 'cross'];
  // sem vector-effect="non-scaling-stroke": no Chrome ele faz o pathLength desenhar só parte do fio em telas largas
  const line = { fill: 'none', strokeWidth: 2, strokeLinecap: 'round' as const };

  return (
    // o nó fica inteiro na seção clara de cima, para não sumir no verde da seção do diagnóstico
    <div
      aria-hidden
      className={`relative z-10 pointer-events-none ${kind === 'knot' ? '-mt-24 md:-mt-32 h-24 md:h-32' : '-my-10 md:-my-14 h-20 md:h-28'}`}
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-full overflow-visible ${kind === 'rtl' ? '-scale-x-100' : ''}`}
      >
        <motion.path d={green} stroke="#1E3A2B" {...line} {...draw(0)} />
        <motion.path d={gold} stroke="#B89758" {...line} {...draw(0.2)} />
      </svg>
      {kind === 'knot' && (
        // o nó fica num SVG próprio para não ser esticado junto com a largura da tela
        <svg viewBox="0 0 40 40" className="absolute left-1/2 top-[60%] w-14 h-14 -translate-x-1/2 -translate-y-1/2 overflow-visible">
          <motion.path d="M20 20 C 4 4, 36 4, 20 20 C 4 36, 36 36, 20 20" stroke="#B89758" {...line} {...draw(1.4)} />
          <motion.circle
            cx={20}
            cy={20}
            r={3.5}
            fill="#1E3A2B"
            initial={{ scale: still ? 1 : 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ delay: still ? 0 : 2.2, type: 'spring', stiffness: 300, damping: 15 }}
          />
        </svg>
      )}
    </div>
  );
};
