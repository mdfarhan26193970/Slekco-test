import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format';

const ACCENTS = ['#2F4BF0', '#D6246E', '#12876F', '#7A46E0', '#E08700', '#0E8FA8'];

/** Brands as a monogram grid — a marketplace is a list of names worth trusting. */
export default function BrandRail({ brands = [], loading }) {
  const list = loading ? Array.from({ length: 10 }) : brands;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {list.map((b, i) => {
        if (!b) return <div key={i} className="skeleton h-[92px] rounded-2xl" />;
        const accent = ACCENTS[i % ACCENTS.length];
        return (
          <Link
            key={b.name}
            to={`/shop?brand=${encodeURIComponent(b.name)}`}
            style={{ '--accent': accent }}
            className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-all duration-300 ease-swift hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_36px_-18px_var(--accent)]"
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-base font-bold text-white transition-transform duration-300 ease-swift group-hover:scale-105"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            >
              {b.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-sm font-bold tracking-[-0.01em]">{b.name}</span>
              <span className="mt-0.5 block font-mono text-2xs uppercase tracking-[0.06em] text-ink-mute">
                from {formatPrice(b.minPrice)}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
