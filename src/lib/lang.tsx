import { flushSync } from 'react-dom';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content, type Lang } from '@/content';

interface Ctx {
  lang: Lang;
  toggle: () => void;
  c: Content;
}

const LangContext = createContext<Ctx | null>(null);
const KEY = 'portfolio-lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s === 'pt' || s === 'en') return s;
    } catch { /* storage indisponível */ }
    return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  const toggle = () => {
    const swap = () => setLang((l) => (l === 'pt' ? 'en' : 'pt'));
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) swap();
    else doc.startViewTransition(() => flushSync(swap));
  };

  return (
    <LangContext.Provider value={{ lang, toggle, c: content[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang fora do LangProvider');
  return ctx;
}
