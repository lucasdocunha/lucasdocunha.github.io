import { useState } from 'react';
import CopyButton from '@/components/CopyButton';
import { citationText, type Citation } from '@/data/citations';
import { useLang } from '@/lib/lang';

/** "Como citar": referência em texto ou BibTeX, com botão de copiar o que está visível. */
export default function Cite({ cite }: { cite: Citation }) {
  const s = useLang().c.papers;
  const [tab, setTab] = useState<'text' | 'bibtex'>('text');

  return (
    <div className="mt-6 border-t border-ink-800 pt-5">
      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-400">{s.cite}</p>
      <div className="mt-3 flex flex-wrap items-center gap-1">
        {(['text', 'bibtex'] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={tab === k}
            onClick={() => setTab(k)}
            className={`tap rounded-full px-3 py-1.5 text-xs transition-colors ${tab === k ? 'bg-ink-850 font-medium text-ink-100' : 'text-ink-400 hover:text-ink-100'}`}
          >
            {k === 'text' ? s.citation : 'BibTeX'}
          </button>
        ))}
        <CopyButton
          key={tab}
          text={tab === 'text' ? citationText(cite) : cite.bibtex}
          label={s.copy}
          copiedLabel={s.copied}
          size={13}
          className="tap ml-auto inline-flex items-center gap-1.5 rounded-full border border-ink-700 px-3.5 py-1.5 text-xs text-ink-300 transition-colors hover:border-accent-400/60 hover:text-ink-100"
        />
      </div>
      {tab === 'text' ? (
        <p className="mt-3 break-words rounded-xl bg-ink-850/60 p-4 text-[13px] leading-relaxed text-ink-300">
          {cite.authors.map((a, i) => (
            <span key={a}>{i === 0 ? <strong className="font-semibold text-ink-100">{a}</strong> : a}, </span>
          ))}
          &quot;{cite.title},&quot; in <em>{cite.venue}</em>, pp. {cite.pages}, {cite.date}. doi:{' '}
          <a href={`https://doi.org/${cite.doi}`} target="_blank" rel="noreferrer" className="text-accent-400 underline-offset-2 hover:underline">{cite.doi}</a>
        </p>
      ) : (
        <pre tabIndex={0} aria-label="BibTeX" className="mt-3 overflow-x-auto overscroll-x-contain rounded-xl bg-ink-850/60 p-4 font-mono text-[11.5px] leading-relaxed text-ink-300">{cite.bibtex}</pre>
      )}
    </div>
  );
}
