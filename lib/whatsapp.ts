// lib/whatsapp.ts
import type { Product } from './types';
import { STOCK_META } from './types';

/** ⚠️ Remplacez par votre numéro WhatsApp Business (format international, sans +) */
export const WHATSAPP_NUMBER = '216XXXXXXXX';

export interface OrderLine {
  product: Product;
  qty: number;
}

export interface OrderCustomer {
  businessName: string;
  ownerName: string;
  phone: string;
  locationUrl?: string;
  notes?: string;
}

export function buildOrderMessage(lines: OrderLine[], customer: OrderCustomer): string {
  const now = new Date().toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const productBlock = lines
    .map((line, i) => {
      const meta = STOCK_META[line.product.stock];
      return [
        `${i + 1}. *${line.product.name}*`,
        `   ▸ Qté : ${line.qty} ${line.product.unit}`,
        `   ▸ PU : ${line.product.price} DT — Total : ${(line.product.price * line.qty).toFixed(2)} DT`,
        `   ▸ Stock vérifié : ${meta.label}`,
      ].join('\n');
    })
    .join('\n\n');

  const parts = [
    `🛒 *NOUVELLE DEMANDE DE DEVIS*`,
    `📅 ${now}`,
    ``,
    `🏪 *CLIENT*`,
    `• Établissement : ${customer.businessName || '—'}`,
    `• Responsable : ${customer.ownerName || '—'}`,
    `• Téléphone : ${customer.phone || '—'}`,
  ];

  if (customer.locationUrl) {
    parts.push(`• Position GPS : ${customer.locationUrl}`);
  }

  parts.push(
    ``,
    `📦 *PRODUITS SÉLECTIONNÉS (${lines.length})*`,
    ``,
    productBlock,
    ``,
    `💰 *TOTAL ESTIMÉ : ${total.toFixed(2)} DT*`,
  );

  if (customer.notes?.trim()) {
    parts.push(``, `📝 *Notes :* ${customer.notes.trim()}`);
  }

  parts.push(``, `— Envoyé depuis le catalogue BESSOU Supply`);

  return parts.join('\n');
}

export function buildWhatsAppLink(lines: OrderLine[], customer: OrderCustomer): string {
  const text = buildOrderMessage(lines, customer);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function mapsUrl(lat: number, lng: number): string {
  return `https://maps.google.com/?q=${lat},${lng}`;
}