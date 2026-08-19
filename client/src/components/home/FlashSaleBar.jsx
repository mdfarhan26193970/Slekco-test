import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

function endOfDay() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
}

function useCountdown(target) {
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);
  const h = String(Math.floor(left / 3_600_000)).padStart(2, '0');
  const m = String(Math.floor((left % 3_600_000) / 60_000)).padStart(2, '0');
  const s = String(Math.floor((left % 60_000) / 1000)).padStart(2, '0');
  return { h, m, s };
}

function TimeBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 font-mono text-sm font-bold tabular-nums text-white sm:h-10 sm:w-10 sm:text-base">
        {value}
      </span>
      <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.1em] text-white/60">{label}</span>
    </div>
  );
}

const MARQUEE_WORDS = ['Flash sale', 'Limited time', 'Prices drop tonight'];

/**
 * A daily-reset countdown plus a scrolling ticker — the "hurry up" strip
 * every marketplace runs above the fold.
 */
export default function FlashSaleBar() {
  const target = endOfDay().getTime();
  const { h, m, s } = useCountdown(target);
  const words = Array.from({ length: 10 }, () => MARQUEE_WORDS).flat();

  return (
    <section className="shell">
      <Link
        to="/shop?sort=price-asc"
        className="group relative block overflow-hidden rounded-[28px] bg-ink shadow-card transition-shadow hover:shadow-lift"
      >
        <div className="flex flex-col items-center gap-5 px-6 py-7 sm:flex-row sm:justify-between sm:px-9 sm:py-8">
          <div className="flex items-center gap-3">
            <TimeBox value={h} label="hrs" />
            <span className="pb-4 font-display text-lg font-bold text-white/30">:</span>
            <TimeBox value={m} label="min" />
            <span className="pb-4 font-display text-lg font-bold text-white/30">:</span>
            <TimeBox value={s} label="sec" />
          </div>

          <div className="text-center sm:text-left">
            <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-white/50">Today only</p>
            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-2 font-display text-2xl font-extrabold text-white sm:justify-start sm:text-3xl">
              Up to 40% off
              <span className="text-white/50">·</span>
              marketplace&#8209;wide
            </p>
          </div>

          <span className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-transform group-hover:-translate-y-0.5">
            Shop the sale <Icon name="arrowRight" size={16} />
          </span>
        </div>

        <div className="flex items-center gap-10 overflow-hidden whitespace-nowrap border-t border-white/10 bg-black/20 py-2.5" aria-hidden="true">
          <div className="flex animate-marquee gap-10">
            {words.map((w, i) => (
              <span key={i} className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-[0.16em] text-white/50">
                <Icon name="spark" size={11} className="fill-current text-white/30" /> {w}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </section>
  );
}
