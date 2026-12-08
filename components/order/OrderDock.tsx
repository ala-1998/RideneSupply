// components/order/OrderDock.tsx
'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useOrder } from '@/components/providers/OrderProvider';
import { PRODUCT_MAP } from '@/lib/products';
import { formatTND } from '@/lib/utils';

export default function OrderDock() {
  const { items, count, openModal } = useOrder();

  const total = Object.entries(items).reduce(
    (sum, [id, qty]) => sum + (PRODUCT_MAP[id]?.price ?? 0) * qty,
    0
  );

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed inset-x-4 bottom-4 z-40 sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          <button
            onClick={openModal}
            className="flex w-full items-center justify-between gap-4 rounded-2xl border border-gold-500/30 bg-ink-900/90 px-4 py-3 shadow-glow backdrop-blur-xl transition hover:border-gold-500/50 sm:w-auto"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-500/15 text-[13px] font-bold text-gold-300">
                {count}
              </span>
              <span className="text-left">
                <span className="block text-[13px] font-semibold text-white">
                  Finaliser la commande
                </span>
                <span className="block text-[11px] text-white/40">
                  ≈ {formatTND(total)} · via WhatsApp
                </span>
              </span>
            </span>
            <span className="text-gold-300">→</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}