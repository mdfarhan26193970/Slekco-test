import { Link } from 'react-router-dom';
import Logo from './Logo';
import Icon from '../ui/Icon';
import { useCatalog } from '../../context/CatalogContext';

const help = [
  { label: 'Track an order', to: '/contact' },
  { label: 'Returns and refunds', to: '/contact' },
  { label: 'Delivery information', to: '/contact' },
  { label: 'Contact support', to: '/contact' },
];

const company = [
  { label: 'About Slekco', to: '/contact' },
  { label: 'Sell with us', to: '/contact' },
  { label: 'Careers', to: '/contact' },
  { label: 'Press', to: '/contact' },
];

const social = [
  { name: 'instagram', label: 'Instagram' },
  { name: 'x', label: 'X' },
  { name: 'facebook', label: 'Facebook' },
  { name: 'youtube', label: 'YouTube' },
];

const trust = [
  { icon: 'shield', label: 'Verified brands' },
  { icon: 'truck', label: 'Tracked delivery' },
  { icon: 'refresh', label: '14-day returns' },
];

export default function Footer() {
  const { categories } = useCatalog();

  return (
    <footer className="mt-20 bg-ink text-white">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="shell flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 sm:justify-between">
          {trust.map((t) => (
            <div key={t.label} className="flex items-center gap-2.5 text-white/70">
              <Icon name={t.icon} size={16} />
              <span className="text-xs font-medium">{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:py-16">
        <div className="lg:col-span-2">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
            One marketplace for six categories and the brands worth keeping. Order from as many as you
            like — it all arrives in a single delivery.
          </p>
          <div className="mt-6 flex gap-2.5">
            {social.map((s) => (
              <a
                key={s.name}
                href="#"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white hover:text-ink"
              >
                <Icon name={s.name} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xs font-semibold uppercase tracking-[0.14em] text-white/40">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/shop?category=${c.slug}`} className="text-white/65 transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xs font-semibold uppercase tracking-[0.14em] text-white/40">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {help.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-white/65 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xs font-semibold uppercase tracking-[0.14em] text-white/40">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {company.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-white/65 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Slekco Marketplace. All rights reserved.</p>
          <p>Built with React, Tailwind, Express and MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
