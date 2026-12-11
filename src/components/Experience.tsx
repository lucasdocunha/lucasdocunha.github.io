import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Reveal, WordReveal } from '@/lib/motion';
import { useLang } from '@/lib/lang';

export default function Experience() {
  const { c } = useLang();
  const e = c.experience;
  const p = c.path;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="experience" className="relative py-14 md:py-24">
      <div className="wrap grid gap-9 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 className="h2 mt-4"><WordReveal text={e.title} /></h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-400">{e.intro}</p>
        </Reveal>

        <div ref={ref} className="relative lg:col-span-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink-800" />
          <motion.div style={{ scaleY: line }} className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent-500 via-amber-400 to-azure-400" />
          <ol className="space-y-8">
            {p.roles.map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-10"
              >
                <span className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-ink-600 bg-ink-950">
                  <span className={`h-[7px] w-[7px] rounded-full ${r.current ? 'bg-accent-500' : 'bg-ink-600'}`} />
                  {r.current && <span className="absolute inset-0 animate-ping rounded-full border border-accent-500/50" />}
                </span>
                <div className="font-mono text-xs text-ink-400">{r.period}</div>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink-100">
                  {r.role} <span className="font-normal text-ink-400">· {r.org}</span>
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-400">{r.line}</p>
              </motion.li>
            ))}
          </ol>

          <p className="relative mt-8 pl-10 text-sm leading-relaxed text-ink-400">
            <span className="absolute -left-1 -top-0.5 bg-ink-950 py-1"><GraduationCap size={22} className="text-accent-400" /></span>
            {p.education}
          </p>
        </div>
      </div>
    </section>
  );
}
