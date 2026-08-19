import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';

const OFFERS = [
  { code: 'SLEK10', text: 'Get an extra 10% off your entire order' },
  { code: 'WELCOME5', text: 'New here? Take 5% off your first order' },
];

/** Copies the code to the clipboard and confirms with a brief label change. */
function CodeChip({ code }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the code is still visible to copy by hand */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-transform hover:-translate-y-0.5"
    >
      <span className="font-mono tracking-[0.06em]">{code}</span>
      <Icon name={copied ? 'check' : 'copy'} size={13} className="text-ink-mute transition-colors group-hover:text-ink" />
      <span className="sr-only">{copied ? 'Copied' : 'Copy code'}</span>
    </button>
  );
}

/** A calm, single-tone announcement strip that rotates between offers. */
export default function CouponRibbon() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % OFFERS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const offer = OFFERS[index];

  return (
    <div className="shell pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <Icon name="spark" size={15} className="fill-current" />
          </span>
          <p key={offer.code} className="clamp-1 animate-fade-up text-sm font-medium text-white sm:text-[0.925rem]">
            {offer.text}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <CodeChip code={offer.code} />
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            {OFFERS.map((o, i) => (
              <span key={o.code} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/30'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
