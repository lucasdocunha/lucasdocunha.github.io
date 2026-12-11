import { useMemo, useRef, useState } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { ExternalLink, Github, Plus, Star } from 'lucide-react';
import { Reveal, WordReveal } from '@/lib/motion';
import { useLang } from '@/lib/lang';
import { getData, type Project } from '@/lib/data';
import ProjectSheet from '@/components/ProjectSheet';
import SwipeRow from '@/components/SwipeRow';

export default function Projects() {
  const { c, lang } = useLang();
  const p = c.projects;
  const { projects } = getData(lang);
  const [picked, setCat] = useState('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  const openDetails = (x: Project) => {
    setSelected(x);
    sheet.current?.showModal();
  };

  const categories = useMemo(() => ['all', ...Array.from(new Set(projects.map((x) => x.category)))], [projects]);
  // as categorias são traduzidas: ao trocar de idioma a escolhida pode não existir mais
  const cat = categories.includes(picked) ? picked : 'all';

  // Destaques primeiro; a chave do carrossel muda com o filtro para reiniciar no primeiro card.
  const list = useMemo(() => {
    const f = cat === 'all' ? projects : projects.filter((x) => x.category === cat);
    return [...f].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [projects, cat]);

  return (
    <section id="projects" className="relative py-14 md:py-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="h2 mt-4 max-w-2xl"><WordReveal text={p.title} /></h2>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-400">{p.intro}</p>
        </Reveal>

        <LayoutGroup>
          <motion.div layoutScroll className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:mt-10 md:flex-wrap md:px-0" role="tablist">
            {categories.map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={cat === k}
                onClick={(e) => {
                  setCat(k);
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }}
                className="tap relative shrink-0 whitespace-nowrap rounded-full border border-ink-700 px-3.5 py-1.5 font-mono text-xs text-ink-300 transition-colors hover:text-ink-100"
              >
                {cat === k && (
                  <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-accent-500/15 border border-accent-500/50" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className={`relative ${cat === k ? 'text-accent-300' : ''}`}>{k === 'all' ? p.all : k}</span>
              </button>
            ))}
          </motion.div>

          <div className="mt-6 md:mt-10">
            <SwipeRow key={cat} label={p.title} className="md:grid-cols-2 lg:grid-cols-3">
              {list.map((x, i) => (
                <motion.article
                  key={x.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex h-full flex-col rounded-2xl border p-6 transition-colors duration-500 ${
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
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {/* after:inset-0 estica o clique para o card inteiro */}
                    <button onClick={() => openDetails(x)} aria-label={`${p.details}: ${x.title}`} aria-haspopup="dialog" className="btn-ghost !px-4 !py-2 text-xs after:absolute after:inset-0 after:rounded-2xl">
                      <Plus size={14} /> {p.details}
                    </button>
                    {x.github && (
                      <a href={x.github} target="_blank" rel="noreferrer" className="btn-ghost relative z-10 !px-4 !py-2 text-xs">
                        <Github size={14} /> {p.code} <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </SwipeRow>
          </div>
        </LayoutGroup>

        <ProjectSheet ref={sheet} project={selected} />
      </div>
    </section>
  );
}
