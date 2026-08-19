import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import ProductImage from '../ui/ProductImage';
import { pluralize } from '../../utils/format';

export default function CategoryGrid({ categories = [], loading }) {
  const list = loading ? Array.from({ length: 6 }) : categories;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
      {list.map((c, i) => {
        if (!c) return <div key={i} className="skeleton aspect-[5/4] rounded-[24px]" />;
        return (
          <Link
            key={c.slug}
            to={`/shop?category=${c.slug}`}
            style={{ '--accent': c.accent }}
            className="group relative flex aspect-[5/4] flex-col justify-end overflow-hidden rounded-[24px] bg-canvas shadow-card transition-all duration-500 ease-swift hover:-translate-y-1.5 hover:shadow-lift"
          >
            <ProductImage
              src={c.image}
              alt=""
              accent={c.accent}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-swift group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            <span
              className="absolute right-4 top-4 flex h-9 w-9 translate-x-2 items-center justify-center rounded-full text-white opacity-0 shadow-sm transition-all duration-300 ease-swift group-hover:translate-x-0 group-hover:opacity-100 sm:right-5 sm:top-5"
              style={{ backgroundColor: c.accent }}
              aria-hidden="true"
            >
              <Icon name="arrowRight" size={15} />
            </span>

            <div className="relative p-4 sm:p-5">
              <span
                className="mb-2 inline-block h-1 w-8 rounded-full transition-all duration-300 group-hover:w-12"
                style={{ backgroundColor: c.accent }}
              />
              <h3 className="font-display text-lg font-bold leading-tight tracking-tight text-white sm:text-xl">
                {c.name}
              </h3>
              <p className="clamp-2 mt-1 hidden text-sm leading-snug text-white/75 sm:block">{c.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.1em] text-white/90">
                {pluralize(c.productCount || 0, 'product')}
                <Icon name="arrowRight" size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
