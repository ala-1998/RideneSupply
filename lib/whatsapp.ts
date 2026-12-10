// lib/whatsapp.ts
import type { Product } from './types';
import { STOCK_META } from './types';

/** Numéro WhatsApp Business au format international, sans + ni espaces. */
export const WHATSAPP_NUMBER = '21629051170';

export interface OrderLine {
  product: Product;
  qty: number;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email?: string;
  latitude: number;
  longitude: number;
}

export function buildOrderMessage(lines: OrderLine[], customer?: OrderCustomer): string {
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
    `🛒 *NOUVELLE COMMANDE*`,
    `📅 ${now}`,
  ];

  if (customer) {
    parts.push(
      ``,
      `🏪 *CLIENT*`,
      `• Nom complet : ${customer.fullName}`,
      `• Téléphone : ${customer.phone}`,
      ...(customer.email ? [`• Email : ${customer.email}`] : []),
      ``,
      `📍 *LIVRAISON*`,
      `• Coordonnées GPS : ${customer.latitude}, ${customer.longitude}`,
      `• Carte : ${mapsUrl(customer.latitude, customer.longitude)}`,
    );
  }

  parts.push(
    ``,
    `📦 *PRODUITS SÉLECTIONNÉS (${lines.length})*`,
    ``,
    productBlock,
    ``,
    `💰 *TOTAL : ${total.toFixed(2)} DT*`,
  );

  parts.push(``, `— Envoyé depuis le catalogue BESSOU Supply`);

  return parts.join('\n');
}

export function buildWhatsAppLink(lines: OrderLine[], customer?: OrderCustomer): string {
  const text = buildOrderMessage(lines, customer);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function mapsUrl(lat: number, lng: number): string {
  return `https://maps.google.com/?q=${lat},${lng}`;
}