'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import StockBadge from './StockBadge';
import { CATEGORY_ACCENT } from '@/lib/products';
import { STOCK_META, type Product } from '@/lib/types';
import { cn, formatTND } from '@/lib/utils';
import { useOrder } from '@/components/providers/OrderProvider';

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { items, add, setQty } = useOrder();
  const reduce = useReducedMotion();

  const qty = items[product.id] ?? 0;
  const meta = STOCK_META[product.stock];
  const disabled = !meta.orderable;
  const accent = CATEGORY_ACCENT[product.category][product.tone];

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const handleAdd = () => {
    if (disabled) return;
    add(product.id, 1);
  };

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      className={cn(
        'glow-card group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07]',
        'bg-[#2a211c]/70 shadow-card backdrop-blur-md transition-colors duration-300 hover:border-[#d7c6b3]/20'
      )}
    >
      {/* Visuel (TSAWWER HNA) */}
      <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-ink-950/50">
        {/* Fond mte3 tsawira */}
        <div className={cn('absolute inset-0 bg-gradient-to-br', accent)} />
        
        {/* Tsawira walla Emoji */}
        <div className="absolute inset-0 grid place-items-center">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              quality={75}
              loading="lazy"
              className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="text-5xl opacity-70 transition-transform duration-500 group-hover:scale-110">
              {product.icon}
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5 pointer-events-none">
          <StockBadge status={product.stock} qty={product.stockQty} />
          {product.featured && (
            <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-semibold text-white/70 ring-1 ring-inset ring-white/10">
              ★ Top
            </span>
          )}
        </div>

        {product.brand && (
          <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-md bg-ink-950/70 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white/50 backdrop-blur">
            {product.brand}
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[15px] font-semibold leading-snug text-white/95">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-white/40">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-white/40"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-gold-300">
                {formatTND(product.price)}
              </p>
              <p className="text-[10.5px] text-white/30">/ {product.unit} · HT</p>
            </div>

            {/* Stepper */}
            {qty > 0 ? (
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5">
                <button
                  onClick={() => setQty(product.id, qty - 1)}
                  className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Diminuer la quantité"
                >
                  −
                </button>
                <span className="min-w-6 text-center text-[13px] font-semibold text-white">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(product.id, qty + 1)}
                  className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Augmenter la quantité"
                >
                  +
                </button>
              </div>
            ) : null}
          </div>

          <button
            onClick={handleAdd}
            disabled={disabled}
            className={cn(
              'mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition active:scale-[0.99]',
              disabled
                ? 'cursor-not-allowed border border-white/[0.06] bg-white/[0.02] text-white/25'
                : 'border border-gold-500/30 bg-gold-500/10 text-gold-300 hover:border-gold-500/50 hover:bg-gold-500/15 hover:shadow-glow'
            )}
          >
            {disabled ? 'Indisponible' : (
              <>
                <span aria-hidden className="text-base leading-none">+</span>
                Ajouter au panier
              </>
            )}
          </button>

          <p className="mt-2 text-center text-[10px] text-white/25">{meta.short}</p>
        </div>
      </div>
    </motion.article>
  );
}