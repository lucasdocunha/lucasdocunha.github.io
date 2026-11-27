import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props<T> {
  items: T[];
  label: string;
  prevLabel: string;
  nextLabel: string;
  renderCard: (item: T, active: boolean) => ReactNode;
  renderDetail?: (item: T) => ReactNode;
}

/**
 * Carrossel estilo coverflow: cards laterais giram em 3D e recuam em escala.
 * Navegação por arrasto, setas, teclado (← →) e clique no card.
 */
export default function CoverflowCarousel<T>({ items, label, prevLabel, nextLabel, renderCard, renderDetail }: Props<T>) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const n = items.length;

  const go = (d: number) => setIndex((i) => Math.min(n - 1, Math.max(0, i + d)));

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const active = items[index];

  return (
    <div className="overflow-x-clip">
      <div
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={onKey}
        className="rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/60"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={onDragEnd}
          className="relative h-[430px] cursor-grab select-none active:cursor-grabbing md:h-[400px]"
          style={{ perspective: 1200 }}
        >
          {items.map((item, i) => {
            const d = i - index;
            const abs = Math.abs(d);
            const hidden = abs > 2;
            return (
              <motion.div
                key={i}
                role="button"
                tabIndex={-1}
                aria-current={d === 0}
                onClick={() => setIndex(i)}
                initial={false}
                animate={{
                  x: `${d * 62}%`,
                  rotateY: d === 0 ? 0 : d > 0 ? -38 : 38,
                  scale: abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7,
                  opacity: hidden ? 0 : abs === 1 ? 0.5 : abs === 2 ? 0.25 : 1,
                  filter: abs === 0 ? 'blur(0px)' : 'blur(1px)',
                }}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 30, mass: 0.9 }}
                style={{ zIndex: 10 - abs, pointerEvents: hidden ? 'none' : 'auto', transformStyle: 'preserve-3d' }}
                className="absolute inset-x-0 mx-auto h-fit inset-y-0 my-auto w-[min(72vw,340px)] cursor-pointer"
              >
                {renderCard(item, d === 0)}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label={prevLabel}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-700 text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100 disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite" className="min-w-[4rem] text-center font-mono text-xs text-ink-400">
          {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={index === n - 1}
          aria-label={nextLabel}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-700 text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100 disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {renderDetail && active && (
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-8 max-w-2xl rounded-2xl border border-ink-800 bg-ink-900/70 p-6 backdrop-blur"
          >
            {renderDetail(active)}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
