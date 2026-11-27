import { useMemo, useState } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';
import { Reveal, WordReveal } from '@/lib/motion';
import { useLang } from '@/lib/lang';
import { getData } from '@/lib/data';

export default function Projects() {
  const { c, lang } = useLang();
  const p = c.projects;
  const { projects } = getData(lang);
  const [cat, setCat] = useState('all');

  const categories = useMemo(() => ['all', ...Array.from(new Set(projects.map((x) => x.category)))], [projects]);

  // Destaques primeiro; a chave do carrossel muda com o filtro para reiniciar no primeiro card.
  const list = useMemo(() => {
    const f = cat === 'all' ? projects : projects.filter((x) => x.category === cat);
    return [...f].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [projects, cat]);

  return (
    <section id="projects" className="relative py-20 md:py-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="h2 mt-4 max-w-2xl"><WordReveal text={p.title} /></h2>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-400">{p.intro}</p>
        </Reveal>

        <LayoutGroup>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist">
            {categories.map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={cat === k}
                onClick={() => setCat(k)}
                className="relative rounded-full border border-ink-700 px-3.5 py-1.5 font-mono text-xs text-ink-300 transition-colors hover:text-ink-100"
              >
                {cat === k && (
                  <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-accent-500/15 border border-accent-500/50" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className={`relative ${cat === k ? 'text-accent-300' : ''}`}>{k === 'all' ? p.all : k}</span>
              </button>
            ))}
          </div>

          <div key={cat} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((x, i) => (
              <motion.article
                key={x.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col rounded-2xl border p-6 transition-colors duration-500 ${
                  x.featured ? 'border-accent-500/30 bg-ink-900/80' : 'border-ink-800 bg-ink-900/70'
                } hover:border-accent-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-400">{x.category}</span>
                  {x.featured && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-300">
                      <Star size={11} fill="currentColor" /> {p.featured}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink-100">{x.title}</h3>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-400">{x.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {x.technologies.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}
                  {x.technologies.length > 4 && <span className="chip">+{x.technologies.length - 4}</span>}
                </div>
                {x.github && (
                  <a href={x.github} target="_blank" rel="noreferrer" className="btn-ghost mt-6 self-start !px-4 !py-2 text-xs">
                    <Github size={14} /> {p.code} <ExternalLink size={12} />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
