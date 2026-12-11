import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal, WordReveal, spotlightMove } from '@/lib/motion';
import CopyButton from '@/components/CopyButton';
import SwipeRow from '@/components/SwipeRow';
import { useLang } from '@/lib/lang';
import type { Paper } from '@/content';

export default function Publications() {
  const { c } = useLang();
  const s = c.papers;
  const r = c.research;
  const published = r.papers.filter((p) => !p.status);
  const ongoing = r.papers.filter((p) => p.status);

  return (
    <section id="papers" className="relative py-14 md:py-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="h2 mt-4 max-w-2xl"><WordReveal text={s.title} /></h2>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-400">{s.intro}</p>
        </Reveal>

        {/* Publicados: cards grandes lado a lado */}
        <div className="mt-9 md:mt-14">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider text-accent-400">{s.published}</p>
          <div className="grid gap-5 md:grid-cols-2">
            {published.map((p, i) => (
              <motion.article
                key={i}
                onMouseMove={spotlightMove}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight group flex min-w-0 flex-col rounded-2xl border border-ink-800 bg-ink-900/70 p-6 md:p-7 transition-colors duration-500 hover:border-accent-500/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink-100 transition-colors duration-500 group-hover:text-accent-400">
                    {p.venue}
                  </span>
                  <span className="font-mono text-xs text-ink-400">{p.year}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug text-ink-100">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{p.summary}</p>
                <PaperLinks p={p} paperLabel={r.paper} codeLabel={r.code} />
                {p.cite && (
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink-800 pt-5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-400">{s.cite}</span>
                    <CopyButton
                      text={p.cite.bibtex}
                      label={s.copy}
                      copiedLabel={s.copied}
                      size={13}
                      className="tap inline-flex items-center gap-1.5 rounded-full border border-ink-700 px-3.5 py-1.5 text-xs text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100"
                    />
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Em andamento: desliza no celular, grid no desktop */}
        <div className="mt-12 md:mt-20">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider text-azure-300">{s.ongoing}</p>
          <SwipeRow label={s.ongoing} className="md:grid-cols-3">
            {ongoing.map((p, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px 0px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col rounded-2xl border border-ink-800 bg-ink-900/70 p-6 transition-colors duration-500 hover:border-azure-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-semibold tracking-tight text-ink-100">{p.venue}</span>
                  <span className="font-mono text-xs text-ink-400">{p.year}</span>
                </div>
                {p.status && (
                  <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-azure-400/30 bg-azure-500/10 px-2 py-0.5 font-mono text-[11px] text-azure-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-azure-400" />{p.status}
                  </span>
                )}
                <h3 className="mt-4 font-display text-base font-medium leading-snug text-ink-100">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{p.summary}</p>
                <PaperLinks p={p} paperLabel={r.paper} codeLabel={r.code} />
              </motion.article>
            ))}
          </SwipeRow>
        </div>

        {/* Temas */}
        <div className="mt-12 md:mt-20">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider text-ink-400">{s.interests}</p>
          <div className="flex flex-wrap gap-2">
            {c.focus.areas.map((a, i) => (
              <motion.span
                key={a.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="chip"
              >
                {a.title}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PaperLinks({ p, paperLabel, codeLabel }: { p: Paper; paperLabel: string; codeLabel: string }) {
  const papers = p.cite?.links ?? (p.link ? [{ label: p.linkLabel ?? paperLabel, href: p.link }] : []);
  if (!papers.length && !p.code) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-5">
      {papers.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="tap inline-flex items-center gap-1.5 rounded-full border border-ink-700 px-4 py-1.5 text-xs text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100">
          {label} <ArrowUpRight size={13} />
        </a>
      ))}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" className="tap inline-flex items-center gap-1.5 rounded-full border border-ink-700 px-4 py-1.5 text-xs text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100">
          <Github size={13} /> {codeLabel}
        </a>
      )}
    </div>
  );
}
