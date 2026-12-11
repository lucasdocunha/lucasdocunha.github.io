import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Props {
  text: string;
  label: string;
  copiedLabel: string;
  className: string;
  size?: number;
  onFail?: () => void;
}

/** Copia `text` e confirma trocando ícone e rótulo por um instante. */
export default function CopyButton({ text, label, copiedLabel, className, size = 15, onFail }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { onFail?.(); }
  };

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      <span className="t-swap" aria-hidden>
        <Copy size={size} data-on={!copied} />
        <Check size={size} data-on={copied} className="text-accent-400" />
      </span>
      <span className="t-swap">
        <span data-on={!copied} aria-hidden={copied}>{label}</span>
        <span data-on={copied} aria-hidden={!copied}>{copiedLabel}</span>
      </span>
    </button>
  );
}
