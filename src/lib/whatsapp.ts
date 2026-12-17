import type { BusinessConfig } from '../config/business';
import type { CartSummary } from './cart';
import { formatCOP } from './money';
import { deliveryFee, type CustomerData } from './order';

/**
 * Pedido por WhatsApp (Click to Chat: https://wa.me/<número>?text=<mensaje>).
 * El enlace abre WhatsApp con el mensaje escrito; el cliente debe pulsar «enviar».
 *
 * Futuro (WhatsApp Business API): `buildOrderPayload` ya produce un objeto
 * estructurado que un backend podría recibir para notificar o automatizar.
 */

export interface OrderPayload {
  items: { id: string; name: string; quantity: number; unitPriceCOP: number; lineTotalCOP: number }[];
  subtotalCOP: number;
  deliveryFeeCOP: number | null;
  totalCOP: number | null;
  customer: CustomerData;
  demo: boolean;
}

export function buildOrderPayload(summary: CartSummary, customer: CustomerData, cfg: BusinessConfig, demo = false): OrderPayload {
  const fee = deliveryFee(customer, cfg);
  return {
    items: summary.lines.map((l) => ({
      id: l.product.id,
      name: l.product.name,
      quantity: l.quantity,
      unitPriceCOP: l.product.priceCOP,
      lineTotalCOP: l.lineTotal,
    })),
    subtotalCOP: summary.subtotal,
    deliveryFeeCOP: fee,
    totalCOP: fee === null ? null : summary.subtotal + fee,
    customer,
    demo,
  };
}

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();

export function buildOrderMessage(order: OrderPayload, cfg: BusinessConfig): string {
  const c = order.customer;
  const out: string[] = [];
  out.push(`Hola, ${cfg.brandName}. ¡Quiero realizar un pedido!`, '');
  if (order.demo) out.push('(PEDIDO DE PRUEBA)', '');
  out.push('*MI PEDIDO:*');
  order.items.forEach((it, i) => {
    out.push(`${i + 1}. ${it.name}`, `Cantidad: ${it.quantity}`, `Precio unitario: ${formatCOP(it.unitPriceCOP)}`);
  });
  out.push('', '*RESUMEN:*', `Subtotal: ${formatCOP(order.subtotalCOP)}`);
  if (c.delivery === 'domicilio') {
    out.push(`Domicilio: ${order.deliveryFeeCOP === null ? 'Por confirmar' : formatCOP(order.deliveryFeeCOP)}`);
  }
  out.push(
    order.totalCOP === null
      ? `Total: ${formatCOP(order.subtotalCOP)} + domicilio por confirmar`
      : `Total: ${formatCOP(order.totalCOP)}`,
  );
  out.push('', '*DATOS DEL CLIENTE:*', `Nombre: ${oneLine(c.name)}`);
  if (c.phone.replace(/\D/g, '')) out.push(`Teléfono: ${oneLine(c.phone)}`);
  if (c.delivery === 'domicilio') {
    out.push('Entrega: Domicilio', `Dirección: ${oneLine(c.address)}`, `Barrio: ${oneLine(c.neighborhood)}`);
  } else {
    out.push(`Entrega: Recoger en ${cfg.delivery.pickup.pointDescription ? oneLine(cfg.delivery.pickup.pointDescription) : 'punto acordado'}`);
  }
  if (c.paymentMethod) out.push(`Pago: ${c.paymentMethod}`);
  if (oneLine(c.notes)) out.push(`Observaciones: ${oneLine(c.notes)}`);
  out.push('', '¡Gracias!');
  return out.join('\n');
}

/**
 * Enlace wa.me. Sin número configurado devuelve `null`: no se puede enviar el pedido.
 * `allowWithoutNumber` (solo modo demostración) abre WhatsApp para elegir el chat.
 */
export function buildWhatsAppUrl(number: string | null, message: string, allowWithoutNumber = false): string | null {
  const digits = (number ?? '').replace(/\D/g, '');
  const valid = digits.length >= 10 && digits.length <= 15;
  if (!valid && !allowWithoutNumber) return null;
  return `https://wa.me/${valid ? digits : ''}?text=${encodeURIComponent(message)}`;
}
