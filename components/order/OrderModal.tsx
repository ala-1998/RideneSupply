'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useOrder } from '@/components/providers/OrderProvider';
import { PRODUCT_MAP } from '@/lib/products';
import { buildWhatsAppLink, mapsUrl, type OrderCustomer, type OrderLine } from '@/lib/whatsapp';
import { formatTND } from '@/lib/utils';

const LocationMap = dynamic(() => import('./LocationMap'), { ssr: false });

export default function OrderModal() {
  const { modalOpen, closeModal, items, setQty, remove, clear } = useOrder();
  const reduce = useReducedMotion();

  const lines: OrderLine[] = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => ({ product: PRODUCT_MAP[id], qty }))
        .filter((line): line is OrderLine => Boolean(line.product) && line.qty > 0),
    [items]
  );
  const total = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const [customer, setCustomer] = useState({ fullName: '', phone: '', email: '' });
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState(false);
  const [customerError, setCustomerError] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen, closeModal]);

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (lines.length === 0) return;
    if (!customer.fullName.trim()) {
      setCustomerError('Veuillez saisir votre nom complet.');
      return;
    }
    if (customer.phone.replace(/\D/g, '').length < 8) {
      setCustomerError('Veuillez saisir un numéro de téléphone valide (8 chiffres minimum).');
      return;
    }
    setCustomerError('');
    if (!location) {
      setLocationError(true);
      return;
    }

    const orderCustomer: OrderCustomer = {
      fullName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      email: customer.email.trim() || undefined,
      latitude: location.lat,
      longitude: location.lng,
    };
    window.open(buildWhatsAppLink(lines, orderCustomer), '_blank', 'noopener,noreferrer');
    closeModal();
  };

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-ink-950/80 backdrop-blur-md"
            onClick={closeModal}
            aria-label="Fermer le panier"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={reduce ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? undefined : { x: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="relative flex h-full w-full max-w-lg flex-col border-l border-white/[0.08] bg-ink-900 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-5 py-5 sm:px-6">
              <div>
                <h2 id="cart-title" className="font-display text-lg font-semibold text-white">
                  Mon panier
                </h2>
                <p className="mt-0.5 text-[12px] text-white/40">
                  {lines.length} {lines.length > 1 ? 'références' : 'référence'} · commande via WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fermer"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCheckout} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {lines.length === 0 ? (
                <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-10 text-center text-[13px] text-white/40">
                  Votre panier est vide. Ajoutez des produits depuis le catalogue.
                </p>
              ) : (
                <div className="space-y-2">
                  {lines.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                    >
                      <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.04] text-lg">
                        {product.icon}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-white/90">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/35">
                          {formatTND(product.price)} / {product.unit}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-gold-300/80">
                          Sous-total : {formatTND(product.price * qty)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty - 1)}
                          aria-label={`Diminuer la quantité de ${product.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                        >
                          −
                        </button>
                        <span className="min-w-5 text-center text-[12px] font-semibold text-white">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty + 1)}
                          aria-label={`Augmenter la quantité de ${product.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(product.id)}
                        aria-label={`Retirer ${product.name} du panier`}
                        className="ml-1 text-[11px] text-white/25 transition hover:text-rose-400"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <section className="mt-6 space-y-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-white/85">Vos coordonnées</h3>
                  <p className="mt-1 text-[11px] text-white/40">
                    Ces informations seront ajoutées à votre commande WhatsApp.
                  </p>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-white/45">
                    Nom complet *
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    required
                    value={customer.fullName}
                    onChange={(event) => {
                      setCustomer((previous) => ({ ...previous, fullName: event.target.value }));
                      setCustomerError('');
                    }}
                    placeholder="Votre nom complet"
                    className="field"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-white/45">
                      Téléphone *
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      value={customer.phone}
                      onChange={(event) => {
                        setCustomer((previous) => ({ ...previous, phone: event.target.value }));
                        setCustomerError('');
                      }}
                      placeholder="+216 20 000 000"
                      className="field"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-white/45">
                      Email (optionnel)
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={customer.email}
                      onChange={(event) => setCustomer((previous) => ({ ...previous, email: event.target.value }))}
                      placeholder="vous@exemple.tn"
                      className="field"
                    />
                  </label>
                </div>
                {customerError && (
                  <p role="alert" className="text-[11px] text-rose-400">
                    {customerError}
                  </p>
                )}

                <div>
                  <div className="mb-2">
                    <h3 className="text-[12px] font-medium text-white/75">Adresse de livraison *</h3>
                    <p className="mt-1 text-[11px] text-white/40">
                      Cliquez sur la carte ou déplacez le marqueur pour choisir le point exact.
                    </p>
                  </div>
                  <LocationMap
                    initialPos={location}
                    onLocationChange={(lat, lng) => {
                      setLocation({ lat, lng });
                      setLocationError(false);
                    }}
                  />
                  {location ? (
                    <a
                      href={mapsUrl(location.lat, location.lng)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-[11px] text-emerald-300/80 hover:text-emerald-300"
                    >
                      Position sélectionnée : {location.lat.toFixed(6)}, {location.lng.toFixed(6)} ↗
                    </a>
                  ) : (
                    <p className="mt-2 text-[11px] text-white/35">
                      Aucune position sélectionnée.
                    </p>
                  )}
                  {locationError && (
                    <p role="alert" className="mt-1 text-[11px] text-rose-400">
                      Sélectionnez votre position de livraison sur la carte.
                    </p>
                  )}
                </div>
              </section>
            </div>

            <div className="border-t border-white/[0.06] bg-ink-850/80 px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-center justify-between text-[13px]">
                <span className="text-white/40">Total général</span>
                <span className="font-display text-lg font-semibold text-gold-300">
                  {formatTND(total)}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={clear}
                  disabled={lines.length === 0}
                  className="rounded-xl border border-white/10 px-4 py-3 text-[13px] text-white/50 transition hover:border-white/20 hover:text-white/80 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Vider le panier
                </button>
                <button
                  type="submit"
                  disabled={lines.length === 0}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-600 px-4 py-3 text-[13.5px] font-semibold text-ink-950 transition hover:shadow-[0_20px_50px_-20px_rgba(52,211,153,0.6)] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-none disabled:bg-white/[0.05] disabled:text-white/25 disabled:shadow-none"
                >
                  Commander sur WhatsApp ↗
                </button>
              </div>
            </div>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
