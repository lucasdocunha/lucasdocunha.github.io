import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Copy, Check, Download, GraduationCap } from 'lucide-react';
import { Reveal } from '@/lib/motion';
import { useLang } from '@/lib/lang';
import { links } from '@/content';

export default function Contact() {
  const { c, lang } = useLang();
  const k = c.contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${links.email}`; }
  };

  const socials = [
    { href: links.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: links.github, label: 'GitHub', Icon: Github },
    { href: links.lattes, label: 'Lattes', Icon: GraduationCap },
    { href: links.cv[lang], label: 'CV', Icon: Download },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,rgba(34,211,160,0.16),transparent_65%)]" />
      <div className="wrap relative text-center">
        <Reveal>
          <p className="eyebrow">{k.eyebrow}</p>
          <h2 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-ink-100">
            {k.title.split(' ').map((w, i) => (
              <motion.span
                key={w + i}
                className={`inline-block mr-[0.25em] ${i === k.title.split(' ').length - 1 ? 'text-gradient' : ''}`}
                initial={{ opacity: 0, y: 40, rotate: 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-ink-400">{k.text}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${links.email}`} className="btn-primary text-base px-5 py-3 sm:px-6"><Mail size={17} /> {links.email}</a>
            <button onClick={copy} className="btn-ghost" aria-live="polite">
              <span className="t-swap" aria-hidden>
                <Copy size={15} data-on={!copied} />
                <Check size={15} data-on={copied} className="text-amber-400" />
              </span>
              <span className="t-swap">
                <span data-on={!copied} aria-hidden={copied}>{k.copy}</span>
                <span data-on={copied} aria-hidden={!copied}>{k.copied}</span>
              </span>
            </button>
          </div>
          <div className="flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink-700 text-ink-300 transition-colors hover:border-accent-400/60 hover:text-accent-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
