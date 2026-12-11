import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useLang } from '@/lib/lang';
import { links } from '@/content';

const IDS = ['experience', 'papers', 'projects', 'contact'] as const;

export default function Navbar() {
  const { c, lang, toggle } = useLang();
  const [active, setActive] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);

  return (
    <header ref={header} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-ink-950/70 backdrop-blur-xl border-b border-ink-800/80' : ''}`}>
      <motion.div className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent-500 via-amber-400 to-azure-400" style={{ scaleX: progress }} />
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex h-full items-center font-display text-lg font-semibold text-ink-100 tracking-tight">
          lucas<span className="text-accent-500">.</span>cunha
        </a>
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-ink-800 bg-ink-900/60 p-1">
          {IDS.map((id) => (
            <li key={id} className="relative">
              {active === id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink-700" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <a href={`#${id}`} className={`relative z-10 block px-4 py-1.5 text-sm transition-colors ${active === id ? 'text-ink-100' : 'text-ink-400 hover:text-ink-100'}`}>
                {c.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} className="tap rounded-full border border-ink-700 px-3 py-1.5 font-mono text-xs text-ink-300 hover:border-accent-400/60 hover:text-ink-100 transition-colors" aria-label="Trocar idioma / switch language">
            <span className={lang === 'pt' ? 'text-accent-400' : ''}>PT</span>
            <span className="mx-1 text-ink-600">/</span>
            <span className={lang === 'en' ? 'text-accent-400' : ''}>EN</span>
          </button>
          <a href={links.cv[lang]} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-3.5 py-1.5 text-xs font-medium text-ink-950 hover:bg-ink-300 transition-colors">
            <Download size={13} /> {c.nav.cv}
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={c.nav.menu}
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink-100 md:hidden"
          >
            <span className="t-swap">
              <Menu size={22} data-on={!open} />
              <X size={22} data-on={open} />
            </span>
          </button>
        </div>

        <div id="mobile-menu" data-open={open} className="t-menu absolute right-4 top-[calc(100%+4px)] w-56 rounded-2xl border border-ink-800 bg-ink-900 p-2 shadow-[0_24px_60px_-20px_rgba(16,60,40,0.4)] md:!hidden">
          {IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`flex min-h-[44px] items-center rounded-xl px-4 text-[15px] transition-colors active:bg-ink-850 ${active === id ? 'bg-ink-850 font-medium text-ink-100' : 'text-ink-300'}`}
            >
              {c.nav[id]}
            </a>
          ))}
          <a href={links.cv[lang]} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-ink-100 text-sm font-medium text-ink-950">
            <Download size={15} /> {c.hero.ctaSecondary}
          </a>
        </div>
      </nav>
    </header>
  );
}
