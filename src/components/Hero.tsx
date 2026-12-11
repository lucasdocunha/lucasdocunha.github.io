import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import NeuralCanvas from './NeuralCanvas';
import { Scramble } from '@/lib/motion';
import { useLang } from '@/lib/lang';
import { links } from '@/content';

const ease = [0.16, 1, 0.3, 1] as const;

/** Foto estática: anel fino, sombra suave e chips fixos. Só entra com um fade. */
function Portrait({ alt, chips }: { alt: string; chips: string[] }) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease }}
      className="relative flex items-center gap-5 sm:gap-8 lg:mx-auto lg:block lg:max-w-[360px]"
    >
      <div className="relative aspect-square w-[min(38vw,180px)] shrink-0 lg:w-full">
        <div className="absolute inset-0 rounded-full border border-accent-500/40 shadow-[0_30px_60px_-30px_rgba(16,60,40,0.35)]" />
        <div className="absolute inset-[6px] overflow-hidden rounded-full bg-ink-900">
          {failed ? (
            <div className="grid h-full w-full place-items-center font-display text-6xl font-semibold text-ink-100">LC</div>
          ) : (
            <img
              src={links.photo}
              alt={alt}
              width={400}
              height={400}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 lg:contents">
        <span className="chip gap-1.5 bg-ink-900 shadow-sm lg:absolute lg:-left-4 lg:top-8">
          <MapPin size={12} className="text-accent-400" /> {chips[0]}
        </span>
        <span className="chip bg-ink-900 shadow-sm lg:absolute lg:-right-3 lg:bottom-10">
          {chips[1]}
        </span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { c, lang } = useLang();
  const h = c.hero;
  const { scrollY } = useScroll();
  // no celular o hero ocupa a tela toda: o parallax empurraria o fim do texto para fora da seção
  const [desktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  const y = useTransform(scrollY, [0, 600], [0, desktop ? 120 : 0]);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">

      {/* rede neural só no desktop, do lado da foto; no celular nem é montada, para não gastar bateria */}
      {desktop && <NeuralCanvas className="absolute inset-0 hidden h-full w-full [mask-image:linear-gradient(90deg,#000_40%,transparent_85%)] lg:block" />}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/40 to-transparent" />

      <motion.div style={{ y }} className="wrap relative z-10 grid w-full items-center gap-7 pt-24 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
            className="mb-4 inline-flex lg:mb-6 items-center gap-2 rounded-full border border-ink-700 bg-ink-900/70 px-3 py-1 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            <span className="font-mono text-[11px] tracking-wider text-ink-300">{h.kicker}</span>
          </motion.div>

          <h1 className="font-display text-ink-100 tracking-tight">
            <span className="mb-2 block text-lg lg:mb-3 font-medium text-ink-400 md:text-xl">
              <Scramble text={h.name} delay={150} />
            </span>
            <span className="block max-w-3xl [text-wrap:balance] text-[min(10.2vw,2.6rem)] font-semibold leading-[1.02] sm:text-6xl md:text-7xl lg:text-[4.25rem]">
              {h.headline.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === 1 ? 'text-gradient' : ''}`}
                    initial={{ y: '110%' }} animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.25 + i * 0.12, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-5 max-w-xl lg:mt-7 text-base leading-relaxed text-ink-300 md:text-lg"
          >
            {h.sub}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8, ease }}
            className="mt-3 flex items-center gap-2 text-base text-ink-300 md:text-lg"
          >
            <span>{h.freelance}</span>
            <a href={links.lupont} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-display font-semibold text-accent-400 transition-colors hover:text-accent-300">
              <Scramble text="Lupont" delay={400} speed={40} />
              <ArrowUpRight size={14} />
            </a>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85, ease }}
            className="mt-7 flex flex-wrap lg:mt-9 items-center gap-3"
          >
            <a href="#papers" className="btn-primary">{h.ctaPrimary} <ArrowDown size={15} /></a>
            <a href={links.cv[lang]} target="_blank" rel="noreferrer" className="btn-ghost"><Download size={15} /> {h.ctaSecondary}</a>
          </motion.div>

          <motion.dl
            initial="hidden" animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } } }}
            className="mt-9 grid max-w-xl grid-cols-3 gap-3 lg:mt-14 lg:gap-4 border-t border-ink-800 pt-6"
          >
            {h.stats.map((s, i) => (
              <motion.div key={i} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
                <dt className="font-display text-lg font-semibold text-ink-100 sm:text-xl md:text-2xl">{s.value}</dt>
                <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-400">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <div className="order-first lg:order-last lg:col-span-5">
          <Portrait alt={h.photoAlt} chips={h.chips} />
        </div>
      </motion.div>
    </section>
  );
}
