import { Children, useState, type ReactNode, type UIEvent } from 'react';

/**
 * No celular: fileira que desliza com o dedo (scroll-snap nativo) e bolinhas de posição.
 * Do `md` para cima vira um grid comum, com as colunas definidas em `className`.
 */
export default function SwipeRow({ children, label, className = '' }: { children: ReactNode; label: string; className?: string }) {
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const max = scrollWidth - clientWidth;
    if (max > 0) setActive(Math.round((scrollLeft / max) * (items.length - 1)));
  };

  return (
    <>
      <div
        role="group"
        aria-label={label}
        onScroll={onScroll}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-5 md:mx-0 md:grid md:gap-5 md:overflow-visible md:px-0 ${className}`}
      >
        {items.map((child, i) => (
          <div key={i} className="w-[86%] shrink-0 snap-start sm:w-[46%] md:w-auto">
            <div className="swipe-item h-full">{child}</div>
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div aria-hidden className="mt-5 flex justify-center gap-1.5 md:hidden">
          {items.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-[width,background-color] duration-[250ms] ease-smooth ${i === active ? 'w-5 bg-accent-400' : 'w-1.5 bg-ink-700'}`} />
          ))}
        </div>
      )}
    </>
  );
}
