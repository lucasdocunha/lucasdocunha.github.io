import { forwardRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { useLang } from '@/lib/lang';
import type { Project } from '@/lib/data';

/** Detalhes do projeto: sobe de baixo no celular, modal centralizado no desktop. */
const ProjectSheet = forwardRef<HTMLDialogElement, { project: Project | null }>(({ project }, ref) => {
  const p = useLang().c.projects;
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-sheet-title"
      className="sheet"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      {project && (
        <div className="p-6 pb-8 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent-400">{project.category}</span>
            <form method="dialog">
              <button aria-label={p.close} className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink-400 transition-colors hover:bg-ink-850 hover:text-ink-100">
                <X size={20} />
              </button>
            </form>
          </div>
          <h3 id="project-sheet-title" className="mt-2 font-display text-2xl font-semibold leading-tight text-ink-100">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-ink-300">{project.description}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-ink-400">{p.tech}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.technologies.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-primary mt-7">
              <Github size={15} /> {p.code} <ExternalLink size={13} />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
});
ProjectSheet.displayName = 'ProjectSheet';

export default ProjectSheet;
