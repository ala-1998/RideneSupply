// components/providers/OrderProvider.tsx
'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface OrderContextValue {
  items: Record<string, number>;
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [modalOpen, setModalOpen] = useState(false);

  const add = useCallback((id: string, qty = 1) => {
    setItems((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + qty }));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const count = useMemo(
    () => Object.values(items).reduce((a, b) => a + b, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, count, add, setQty, remove, clear, modalOpen, openModal, closeModal }),
    [items, count, add, setQty, remove, clear, modalOpen, openModal, closeModal]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside <OrderProvider>');
  return ctx;
}