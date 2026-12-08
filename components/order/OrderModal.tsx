'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic'; // 👈 Zidna hadhi
import { useOrder } from '@/components/providers/OrderProvider';
import { PRODUCT_MAP } from '@/lib/products';
import { buildWhatsAppLink, mapsUrl, type OrderLine } from '@/lib/whatsapp';
import { STOCK_META } from '@/lib/types';
import { cn, formatTND } from '@/lib/utils';

// Houni njibou el Kharita dynamique (bach ma yt7elch el page b mochkla fel serveur)
const LocationMap = dynamic(() => import('./LocationMap'), { ssr: false });

type GeoState = 'idle' | 'loading' | 'ok' | 'error';

export default function OrderModal() {
  const { modalOpen, closeModal, items, setQty, remove, clear } = useOrder();
  const reduce = useReducedMotion();

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoState, setGeoState] = useState<GeoState>('idle');
  const [touched, setTouched] = useState(false);

  const lines: OrderLine[] = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => ({ product: PRODUCT_MAP[id], qty }))
        .filter((l): l is OrderLine => Boolean(l.product) && l.qty > 0),
    [items]
  );

  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const phoneValid = phone.replace(/\D/g, '').length >= 8;
  const formValid = businessName.trim().length > 1 && phoneValid && lines.length > 0;

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeModal();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [modalOpen, closeModal]);

  // 👈 Houni ki yenzel 3al bouton, n7ottou chargement w n7allou el position
  const requestLocation = () => {
    if (!('geolocation' in navigator)) {
      setGeoState('error');
      return;
    }
    setGeoState('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // 7attina el blasa el 7a9i9iya mte3ou
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoState('ok');
      },
      () => setGeoState('error'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSubmit = () => {
    setTouched(true);
    if (!formValid) return;

    const url = buildWhatsAppLink(lines, {
      businessName: businessName.trim(),
      ownerName: ownerName.trim(),
      phone: phone.trim(),
      locationUrl: coords ? mapsUrl(coords.lat, coords.lng) : undefined,
      notes,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    closeModal();
  };

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
            onClick={closeModal}
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            initial={reduce ? false : { y: 40, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { y: 30, opacity: 0, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/[0.08] bg-ink-900 sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-5 py-4 sm:px-6">
              <div>
                <h2 id="order-modal-title" className="font-display text-lg font-semibold text-white">
                  Finaliser votre commande
                </h2>
                <p className="mt-0.5 text-[12px] text-white/40">
                  Votre sélection part directement sur WhatsApp.
                </p>
              </div>
              <button
                onClick={closeModal}
                aria-label="Fermer"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Lignes */}
              <div className="space-y-2">
                {lines.length === 0 && (
                  <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-8 text-center text-[13px] text-white/40">
                    Votre sélection est vide.
                  </p>
                )}

                {lines.map(({ product, qty }) => {
                  const meta = STOCK_META[product.stock];
                  return (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.04] text-lg">
                        {product.icon}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-white/90">
                          {product.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/35">
                          <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} />
                          {meta.label} · {formatTND(product.price)}/{product.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5">
                        <button
                          onClick={() => setQty(product.id, qty - 1)}
                          className="grid h-6 w-6 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                          aria-label="Diminuer"
                        >
                          −
                        </button>
                        <span className="min-w-5 text-center text-[12px] font-semibold text-white">
                          {qty}
                        </span>
                        <button
                          onClick={() => setQty(product.id, qty + 1)}
                          className="grid h-6 w-6 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                          aria-label="Augmenter"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => remove(product.id)}
                        aria-label="Retirer"
                        className="ml-1 text-[11px] text-white/25 transition hover:text-rose-400"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Formulaire */}
              <div className="mt-6 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Nom de l’établissement *">
                    <input
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Café El Medina"
                      className="field"
                      autoComplete="organization"
                    />
                    {touched && businessName.trim().length < 2 && (
                      <ErrorText>Champ requis</ErrorText>
                    )}
                  </Field>

                  <Field label="Nom du responsable">
                    <input
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Mohamed B."
                      className="field"
                      autoComplete="name"
                    />
                  </Field>
                </div>

                <Field label="Téléphone *">
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+216 20 000 000"
                    className="field"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                  {touched && !phoneValid && <ErrorText>Numéro invalide (8 chiffres min.)</ErrorText>}
                </Field>

                {/* GÉOLOCALISATION & MAP */}
                <div>
                  {geoState !== 'ok' && (
                    <button
                      type="button"
                      onClick={requestLocation}
                      disabled={geoState === 'loading'}
                      className={cn(
                        'flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-[13px] font-medium transition',
                        geoState === 'error'
                          ? 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                          : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-gold-500/35 hover:text-white'
                      )}
                    >
                      {geoState === 'loading' ? 'Recherche de votre position...' : '📍 Ouvrir la carte pour placer votre position'}
                      {geoState === 'loading' && (
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      )}
                    </button>
                  )}

                  {/* ILA EL MAP T7ALLET, T7OTT HNA */}
                  {geoState === 'ok' && coords && (
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2">
                      <p className="mb-2 text-[11px] text-white/50">
                        Déplacez le point sur votre café pour une précision exacte :
                      </p>
                      <LocationMap 
                        initialPos={coords} 
                        onLocationChange={(lat, lng) => setCoords({ lat, lng })}
                      />
                      <p className="mt-2 truncate text-[10px] text-emerald-400/80">
                        Position validée : {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                      </p>
                    </div>
                  )}

                  {geoState === 'error' && (
                    <ErrorText>
                      Localisation refusée. Vous pouvez continuer sans position GPS.
                    </ErrorText>
                  )}
                </div>

                <Field label="Notes (optionnel)">
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Heure de livraison, instructions d’accès…"
                    className="field resize-none"
                  />
                </Field>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-white/[0.06] bg-ink-850/80 px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-center justify-between text-[13px]">
                <span className="text-white/40">Total estimé ({lines.length} réf.)</span>
                <span className="font-display text-lg font-semibold text-gold-300">
                  {formatTND(total)}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={clear}
                  className="rounded-xl border border-white/10 px-4 py-3 text-[13px] text-white/50 transition hover:border-white/20 hover:text-white/80"
                >
                  Vider
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={lines.length === 0}
                  className={cn(
                    'flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition active:scale-[0.99]',
                    lines.length === 0
                      ? 'cursor-not-allowed bg-white/[0.05] text-white/25'
                      : 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-ink-950 hover:shadow-[0_20px_50px_-20px_rgba(52,211,153,0.6)]'
                  )}
                >
                  Envoyer sur WhatsApp ↗
                </button>
              </div>

              <p className="mt-2 text-center text-[10.5px] text-white/25">
                Aucun compte requis · Aucune donnée stockée sur ce site
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-white/35">
        {label}
      </span>
      {children}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-[11px] text-rose-400/90">{children}</p>;
}