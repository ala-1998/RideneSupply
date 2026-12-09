// components/catalog/CatalogSection.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import CategoryFilter, { type StockFilter } from './CategoryFilter';
import ProductCard from './ProductCard';
import { CATEGORIES, PRODUCTS, countByCategory, shuffleProducts } from '@/lib/products';
import type { CategoryId } from '@/lib/types';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const reduce = useReducedMotion();

  const counts = useMemo(() => countByCategory(PRODUCTS), []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShuffleSeed(Math.floor(Math.random() * 0x100000000));
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const handleCategoryChange = (category: CategoryId | 'all') => {
    setActiveCategory(category);
    setShuffleSeed(Math.floor(Math.random() * 0x100000000));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchingProducts = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (stockFilter !== 'all' && p.stock !== stockFilter) return false;
      if (!q) return true;

      const haystack = [p.name, p.brand ?? '', p.description, ...p.tags]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return shuffleProducts(matchingProducts, shuffleSeed);
  }, [activeCategory, query, stockFilter, shuffleSeed]);

  return (
    <section id="catalogue" className="relative scroll-mt-24 pb-24 pt-20">
      <div className="container-x">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-500/80">
            Catalogue & disponibilité
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tout ce qu’il faut à votre comptoir
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/45">
            Les statuts de stock sont mis à jour chaque matin. Composez votre sélection,
            puis envoyez-la directement sur WhatsApp — sans compte, sans formulaire.
          </p>
        </div>

        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          query={query}
          onQueryChange={setQuery}
          stockFilter={stockFilter}
          onStockFilterChange={setStockFilter}
          counts={counts}
          totalCount={PRODUCTS.length}
          resultCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-ink-900/50 px-6 py-20 text-center">
            <p className="text-3xl">🔍</p>
            <p className="mt-3 font-display text-lg text-white/80">Aucun produit trouvé</p>
            <p className="mt-1 text-[13px] text-white/40">
              Essayez un autre mot-clé ou réinitialisez les filtres.
            </p>
            <button
              onClick={() => {
                handleCategoryChange('all');
                setQuery('');
                setStockFilter('all');
              }}
              className="mt-6 rounded-full border border-gold-500/30 bg-gold-500/10 px-5 py-2 text-[13px] font-medium text-gold-300 transition hover:bg-gold-500/15"
            >
              Réinitialiser
            </button>
          </div>
        ) : (
          <motion.div
            layout={!reduce}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Rappel catégories */}
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                handleCategoryChange(c.id);
                document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-left transition hover:border-gold-500/25 hover:bg-white/[0.04]"
            >
              <span className="text-xl">{c.icon}</span>
              <p className="mt-2 text-[13px] font-semibold text-white/85">{c.name}</p>
              <p className="mt-0.5 text-[11px] text-white/35">
                {counts[c.id] ?? 0} références
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}