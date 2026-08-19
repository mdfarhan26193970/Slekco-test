import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import ProductImage from '../ui/ProductImage';
import { discountPercent, formatPrice } from '../../utils/format';

/**
 * Three promo tiles at once, auto-advancing — the "wall of banners" layout
 * a marketplace homepage opens with. Each tile is built from a real
 * category or featured product, never a static asset.
 */
function Tile({ kind, category, product }) {
  if (kind === 'category' && category) {
    return (
      <Link
        to={`/shop?category=${category.slug}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-6 shadow-card transition-all duration-500 ease-swift hover:-translate-y-1.5 hover:shadow-lift"
      >
        <div className="absolute inset-0" style={{ backgroundColor: `${category.accent}12` }} />
        <ProductImage
          src={category.image}
          alt=""
          accent={category.accent}
          className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-700 ease-swift group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-surface via-surface/60 to-transparent" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.08em] text-ink shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: category.accent }} />
            Spotlight
          </span>
        </div>

        <div className="relative">
          <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.01em]">{category.name}</h3>
          <p className="clamp-2 mt-1.5 max-w-[88%] text-sm leading-relaxed text-ink-soft">{category.description}</p>
          <span
            className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform group-hover:-translate-y-0.5"
            style={{ backgroundColor: category.accent }}
          >
            Shop now <Icon name="arrowRight" size={15} />
          </span>
        </div>
      </Link>
    );
  }

  if (kind === 'deal' && product) {
    const accent = product.category?.accent || '#14161A';
    const off = discountPercent(product.price, product.mrp);
    return (
      <Link
        to={`/product/${product.slug}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-6 shadow-card transition-all duration-500 ease-swift hover:-translate-y-1.5 hover:shadow-lift"
      >
        <div className="absolute inset-0" style={{ backgroundColor: `${accent}0F` }} />
        <ProductImage
          src={product.images?.[0]}
          alt={product.name}
          accent={accent}
          className="absolute inset-0 h-full w-full object-contain object-right-bottom p-4 opacity-95 transition-transform duration-700 ease-swift group-hover:scale-105"
        />

        <div className="relative">
          {off > 0 && (
            <span className="inline-flex items-center rounded-full px-2.5 py-1 text-2xs font-semibold text-white shadow-sm" style={{ backgroundColor: accent }}>
              Up to {off}% off
            </span>
          )}
        </div>

        <div className="relative max-w-[68%] rounded-2xl bg-surface/90 p-3 backdrop-blur">
          <p className="text-2xs font-semibold uppercase tracking-[0.08em] text-ink-mute">{product.brand}</p>
          <h3 className="clamp-2 mt-1 font-display text-lg font-bold leading-[1.15] tracking-[-0.01em]">{product.name}</h3>
          <p className="mt-1.5 font-display text-lg font-bold">{formatPrice(product.price)}</p>
        </div>
      </Link>
    );
  }

  return <div className="skeleton h-full rounded-[28px]" />;
}

export default function Hero({ products = [], categories = [] }) {
  const slides = [
    categories[0] && { kind: 'category', category: categories[0] },
    products[0] && { kind: 'deal', product: products[0] },
    categories[1] && { kind: 'category', category: categories[1] },
    products[1] && { kind: 'deal', product: products[1] },
    categories[2] && { kind: 'category', category: categories[2] },
  ].filter(Boolean);

  const perView = 3;
  const [page, setPage] = useState(0);
  const pages = Math.max(1, slides.length - perView + 1);

  useEffect(() => {
    if (slides.length <= perView) return undefined;
    const t = setInterval(() => setPage((p) => (p + 1) % pages), 4800);
    return () => clearInterval(t);
  }, [slides.length, pages]);

  const visible = slides.length
    ? Array.from({ length: perView }, (_, i) => slides[(page + i) % slides.length])
    : Array.from({ length: perView });

  return (
    <section className="relative overflow-hidden">
      <div className="shell py-9 lg:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 lg:mb-9">
          <div>
            <p className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Six categories</span><span className="text-line-strong">/</span>
              <span>Twelve brands</span><span className="text-line-strong">/</span>
              <span>One checkout</span>
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.02em] sm:text-[2.75rem] lg:text-5xl">
              Six aisles. One basket.
            </h1>
          </div>

          {slides.length > perView && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + pages) % pages)}
                aria-label="Previous promotions"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-soft shadow-card transition-colors hover:text-ink"
              >
                <Icon name="chevronLeft" size={17} />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % pages)}
                aria-label="Next promotions"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-soft shadow-card transition-colors hover:text-ink"
              >
                <Icon name="chevronRight" size={17} />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((slide, i) => (
            <div
              key={(slide?.category?.slug || slide?.product?._id || i) + page}
              className="aspect-[4/5] animate-fade-up sm:aspect-[5/6] lg:aspect-[4/5]"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Tile {...slide} />
            </div>
          ))}
        </div>

        {slides.length > perView && (
          <div className="mt-7 flex justify-center gap-1.5">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Go to promotion set ${i + 1}`}
                aria-current={page === i}
                className={`h-1.5 rounded-full transition-all ${page === i ? 'w-7 bg-ink' : 'w-1.5 bg-line-strong'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
