import type { BusinessConfig } from '../config/business';

export type DeliveryMode = 'domicilio' | 'recoger';

export interface CustomerData {
  name: string;
  phone: string;
  delivery: DeliveryMode | '';
  address: string;
  neighborhood: string;
  notes: string;
  paymentMethod: string;
  acceptsPrivacy: boolean;
}

export const emptyCustomer: CustomerData = {
  name: '',
  phone: '',
  delivery: '',
  address: '',
  neighborhood: '',
  notes: '',
  paymentMethod: '',
  acceptsPrivacy: false,
};

export type FieldErrors = Partial<Record<keyof CustomerData, string>>;

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

export function availableDeliveryModes(cfg: BusinessConfig): DeliveryMode[] {
  const modes: DeliveryMode[] = [];
  if (cfg.delivery.homeDelivery.enabled) modes.push('domicilio');
  if (cfg.delivery.pickup.enabled) modes.push('recoger');
  return modes;
}

export function validateCustomer(d: CustomerData, cfg: BusinessConfig): FieldErrors {
  const e: FieldErrors = {};
  const name = clean(d.name);
  if (name.length < 2) e.name = 'Escribe tu nombre para saber a quién le llevamos las galletas.';
  else if (name.length > 60) e.name = 'Usa máximo 60 caracteres.';

  const digits = d.phone.replace(/\D/g, '');
  if (cfg.customerPhoneField === 'required' && digits.length === 0) e.phone = 'Escribe un teléfono de contacto.';
  else if (cfg.customerPhoneField !== 'hidden' && digits.length > 0 && (digits.length < 7 || digits.length > 13))
    e.phone = 'Revisa el número: debe tener entre 7 y 13 dígitos.';

  const modes = availableDeliveryModes(cfg);
  if (!d.delivery || !modes.includes(d.delivery)) e.delivery = 'Elige cómo quieres recibir tu pedido.';

  if (d.delivery === 'domicilio') {
    if (clean(d.address).length < 5) e.address = 'Escribe la dirección de entrega.';
    else if (clean(d.address).length > 120) e.address = 'Usa máximo 120 caracteres.';
    const zones = cfg.delivery.homeDelivery.zones;
    if (zones.length > 0) {
      if (!zones.some((z) => z.name === d.neighborhood)) e.neighborhood = 'Elige tu barrio o zona.';
    } else if (clean(d.neighborhood).length < 2) e.neighborhood = 'Escribe tu barrio.';
  }

  if (cfg.paymentMethods.length > 0 && !cfg.paymentMethods.includes(d.paymentMethod)) e.paymentMethod = 'Elige un método de pago.';
  if (clean(d.notes).length > 300) e.notes = 'Usa máximo 300 caracteres.';
  if (!d.acceptsPrivacy) e.acceptsPrivacy = 'Necesitamos tu autorización para usar tus datos en este pedido.';
  return e;
}

/** Tarifa de domicilio conocida, o `null` si se confirma por WhatsApp. 0 para recoger. */
export function deliveryFee(d: Pick<CustomerData, 'delivery' | 'neighborhood'>, cfg: BusinessConfig): number | null {
  if (d.delivery === 'recoger') return 0;
  if (d.delivery !== 'domicilio') return null;
  const zones = cfg.delivery.homeDelivery.zones;
  if (zones.length > 0) return zones.find((z) => z.name === d.neighborhood)?.feeCOP ?? null;
  return cfg.delivery.homeDelivery.defaultFeeCOP;
}
