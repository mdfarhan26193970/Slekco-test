import { Link } from 'react-router-dom';
import { fetchProducts } from '../../api/products';
import { useApi } from '../../hooks/useApi';
import Icon from '../ui/Icon';
import ProductImage from '../ui/ProductImage';
import { formatPrice } from '../../utils/format';

/**
 * Hover mega-menu for one category — brands, price bands and a couple of
 * live product thumbnails, fetched only once the menu is actually open.
 */
export default function NavMegaMenu({ category, open }) {
  const { data, loading } = useApi(
    (o) => fetchProducts({ category: category.slug, limit: 4, sort: 'popular' }, o),
    [category.slug],
    { skip: !open }
  );

  const brands = data?.facets?.brands || [];
  const [lo, hi] = data?.facets?.priceRange || [0, 0];
  const bands = [
    { label: `Under ${formatPrice(2000)}`, min: '', max: 2000 },
    { label: `${formatPrice(2000)} – ${formatPrice(10000)}`, min: 2000, max: 10000 },
    { label: `Over ${formatPrice(10000)}`, min: 10000, max: '' },
  ];

  if (!open) return null;

  return (
    <div
      className="absolute left-0 top-full z-40 w-full origin-top animate-fade-up border-t border-line bg-surface shadow-pop"
      role="menu"
    >
      <div className="shell grid grid-cols-[1fr_1fr_1.2fr] gap-8 py-7">
        <div>
          <p className="eyebrow mb-3">Shop by brand</p>
          {loading ? (
            <div className="space-y-2">
              {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-4 w-28 rounded-full" />)}
            </div>
          ) : brands.length === 0 ? (
            <p className="text-sm text-ink-mute">No brands yet.</p>
          ) : (
            <ul className="space-y-2">
              {brands.slice(0, 7).map((b) => (
                <li key={b}>
                  <Link
                    to={`/shop?category=${category.slug}&brand=${encodeURIComponent(b)}`}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="eyebrow mb-3">Shop by price</p>
          <ul className="space-y-2">
            {bands.map((b) => (
              <li key={b.label}>
                <Link
                  to={`/shop?category=${category.slug}&minPrice=${b.min}&maxPrice=${b.max}`}
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {b.label}
                </Link>
              </li>
            ))}
          </ul>
          {lo > 0 && (
            <p className="mt-4 font-mono text-2xs uppercase tracking-[0.1em] text-ink-mute">
              {formatPrice(lo)} – {formatPrice(hi)} across this category
            </p>
          )}
          <Link
            to={`/shop?category=${category.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: category.accent }}
          >
            Shop all {category.name} <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <div>
          <p className="eyebrow mb-3">Popular right now</p>
          {loading ? (
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-square rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {(data?.items || []).map((p) => (
                <Link
                  key={p._id}
                  to={`/product/${p.slug}`}
                  className="group overflow-hidden rounded-xl border border-line"
                  style={{ backgroundColor: `${category.accent}0A` }}
                  title={p.name}
                >
                  <div className="aspect-square overflow-hidden">
                    <ProductImage
                      src={p.images?.[0]}
                      alt={p.name}
                      accent={category.accent}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
