import { useEffect, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** Aparece ao entrar na viewport. */
export function Reveal({ children, delay = 0, className = '', y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Título que revela palavra a palavra ao entrar na viewport. */
export function WordReveal({ text, className = '' }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          {i > 0 && ' '}
          {/* quem é observado é a máscara: a palavra começa 100% cortada por ela e nunca "entraria" na viewport */}
          <motion.span
            aria-hidden
            className="inline-block overflow-hidden align-top pb-1"
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-40px 0px' }}
          >
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const GLYPHS ='!<>-_\\/[]{}—=+*^?#01ΣλΔ∇';

/** Texto que "decodifica" a partir de caracteres aleatórios. */
export function Scramble({ text, delay = 0, speed = 28, className = '' }: { text: string; delay?: number; speed?: number; className?: string }) {
  const reduced = useReducedMotion();
  const [out, setOut] = useState(reduced ? text : '');

  useEffect(() => {
    if (reduced) { setOut(text); return; }
    let frame = 0;
    let raf = 0;
    let start: number | null = null;
    const total = text.length;
    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start - delay;
      if (elapsed < 0) { raf = requestAnimationFrame(tick); return; }
      frame = Math.floor(elapsed / speed);
      const revealed = Math.min(total, Math.floor(frame / 1.6));
      let s = '';
      for (let i = 0; i < total; i++) {
        if (text[i] === ' ') s += ' ';
        else if (i < revealed) s += text[i];
        else if (i < revealed + 6) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        else s += ' ';
      }
      setOut(s);
      if (revealed < total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, delay, speed, reduced]);

  return <span className={className} aria-label={text}><span aria-hidden>{out}</span></span>;
}

/** Atualiza --mx/--my no elemento para o efeito .spotlight */
export function spotlightMove(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
