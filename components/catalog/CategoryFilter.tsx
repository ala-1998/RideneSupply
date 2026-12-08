// components/catalog/CategoryFilter.tsx
'use client';

import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/products';
import type { CategoryId, StockStatus } from '@/lib/types';

export type StockFilter = StockStatus | 'all';

interface Props {
  activeCategory: CategoryId | 'all';
  onCategoryChange: (id: CategoryId | 'all') => void;
  query: string;
  onQueryChange: (q: string) => void;
  stockFilter: StockFilter;
  onStockFilterChange: (s: StockFilter) => void;
  counts: Record<string, number>;
  totalCount: number;
  resultCount: number;
}

const STOCK_OPTIONS: { value: StockFilter; label: string }[] = [
  { value: 'all', label: 'Tous les stocks' },
  { value: 'in_stock', label: 'En Stock' },
  { value: 'limited', label: 'Stock Limité' },
  { value: 'on_order', label: 'Sur Commande' },
];

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
  stockFilter,
  onStockFilterChange,
  counts,
  totalCount,
  resultCount,
}: Props) {
  return (
    <div
      id="categories"
      className="sticky top-16 z-30 -mx-5 mb-8 border-y border-white/[0.06] bg-ink-950/85 px-5 py-3 backdrop-blur-xl md:top-20 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Catégories */}
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5">
          <FilterPill
            active={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            label="Tout"
            count={totalCount}
            icon="✦"
          />
          {CATEGORIES.map((c) => (
            <FilterPill
              key={c.id}
              active={activeCategory === c.id}
              onClick={() => onCategoryChange(c.id)}
              label={c.short}
              count={counts[c.id] ?? 0}
              icon={c.icon}
            />
          ))}
        </div>

        {/* Recherche + stock */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-56 lg:flex-none">
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Rechercher un produit…"
              className="field h-10 py-0 pl-9 text-[13px]"
              aria-label="Rechercher un produit"
            />
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
              ⌕
            </span>
          </div>

          <select
            value={stockFilter}
            onChange={(e) => onStockFilterChange(e.target.value as StockFilter)}
            className="field h-10 w-auto cursor-pointer py-0 pr-8 text-[13px]"
            aria-label="Filtrer par disponibilité"
          >
            {STOCK_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-ink-900">
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-2 text-[11px] text-white/30">
        {resultCount} produit{resultCount > 1 ? 's' : ''} affiché{resultCount > 1 ? 's' : ''}
        {activeCategory !== 'all' && ' · filtre actif'}
      </p>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  count,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-all duration-300',
        active
          ? 'border-gold-500/45 bg-gold-500/12 text-gold-200 shadow-glow'
          : 'border-white/[0.08] bg-white/[0.025] text-white/55 hover:border-white/20 hover:text-white/85'
      )}
    >
      <span className="text-[13px] leading-none opacity-80">{icon}</span>
      {label}
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
          active ? 'bg-gold-500/20 text-gold-200' : 'bg-white/[0.06] text-white/40'
        )}
      >
        {count}
      </span>
    </button>
  );
}