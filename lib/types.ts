export type StockStatus = 'in_stock' | 'limited' | 'on_order' | 'out_of_stock';

export type CategoryId = 'chicha' | 'consommables' | 'verrerie' | 'sirops' | 'materielles' | 'sucre';

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  category: CategoryId;
  unit: string;
  price: number;
  stock: StockStatus;
  stockQty?: number;
  description: string;
  tags: string[];
  featured?: boolean;
  icon: string;
  image?: string; // 👈 Zidna hadhi
  tone: 0 | 1 | 2 | 3;
}

export interface StockMeta {
  label: string;
  short: string;
  dot: string;
  chip: string;
  orderable: boolean;
}

export const STOCK_META: Record<StockStatus, StockMeta> = {
  in_stock: {
    label: 'En Stock',
    short: 'Disponible immédiatement',
    dot: 'bg-emerald-400',
    chip: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/25',
    orderable: true,
  },
  limited: {
    label: 'Stock Limité',
    short: 'Quantités restantes limitées',
    dot: 'bg-gold-400',
    chip: 'bg-gold-500/10 text-gold-300 ring-1 ring-inset ring-gold-500/30',
    orderable: true,
  },
  on_order: {
    label: 'Sur Commande',
    short: 'Réapprovisionnement 5–7 jours',
    dot: 'bg-sky-400',
    chip: 'bg-sky-500/10 text-sky-300 ring-1 ring-inset ring-sky-500/25',
    orderable: true,
  },
  out_of_stock: {
    label: 'Rupture',
    short: 'Indisponible pour le moment',
    dot: 'bg-rose-400',
    chip: 'bg-rose-500/10 text-rose-300 ring-1 ring-inset ring-rose-500/25',
    orderable: false,
  },
};