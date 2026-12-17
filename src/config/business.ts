import { env } from './env';

/**
 * ─────────────────────────────────────────────────────────────
 *  DATOS COMERCIALES DE BLESSCRUMB · ÚNICO LUGAR PARA EDITARLOS
 * ─────────────────────────────────────────────────────────────
 * Todo lo que está en `null` o vacío es información PENDIENTE.
 * La tienda la oculta o la muestra como «por confirmar» hasta que
 * se complete. No escribas datos de ejemplo aquí: se publicarían.
 *
 * Precios: ver src/catalog/products.ts
 * Número de WhatsApp: variable VITE_WHATSAPP_NUMBER (.env.local)
 */

export interface DeliveryZone {
  /** Nombre del barrio o zona, tal como lo verá el cliente. */
  name: string;
  /** Tarifa en pesos colombianos. `null` = se confirma por WhatsApp. */
  feeCOP: number | null;
}

export type PhoneFieldMode = 'hidden' | 'optional' | 'required';

export interface BusinessConfig {
  brandName: string;
  whatsappNumber: string | null;
  city: string | null;
  /** Horario de atención en texto libre. Ej: «Lunes a sábado, 9:00 a. m. – 6:00 p. m.» */
  hours: string | null;
  delivery: {
    homeDelivery: {
      enabled: boolean;
      /** Zonas con tarifa propia. Si está vacío, el cliente escribe su barrio y la tarifa se confirma por WhatsApp. */
      zones: DeliveryZone[];
      /** Tarifa general cuando no hay zonas. `null` = por confirmar. */
      defaultFeeCOP: number | null;
    };
    pickup: {
      enabled: boolean;
      /** Descripción del punto de recogida. `null` = «punto acordado por WhatsApp». */
      pointDescription: string | null;
    };
  };
  /** Métodos de pago aceptados. Si está vacío, el formulario no pregunta por el pago. */
  paymentMethods: string[];
  /** Teléfono del cliente en el formulario. WhatsApp ya comparte su número. */
  customerPhoneField: PhoneFieldMode;
  /** Máximo de unidades por referencia en un pedido (límite técnico, no comercial). */
  maxUnitsPerProduct: number;
  socials: {
    instagram: string | null;
    tiktok: string | null;
    facebook: string | null;
  };
  contact: {
    email: string | null;
    phoneDisplay: string | null;
  };
  /** Datos obligatorios del proveedor en comercio electrónico (Ley 1480 de 2011, art. 50). */
  legal: {
    legalName: string | null;
    taxId: string | null;
    address: string | null;
    email: string | null;
    /** Fecha de la última actualización de las políticas, ej. «17 de diciembre de 2026». */
    policiesUpdatedAt: string | null;
  };
  siteUrl: string | null;
}

export const business: BusinessConfig = {
  brandName: 'BlessCrumb',
  whatsappNumber: env.whatsappNumber || null,
  city: null,
  hours: null,
  delivery: {
    homeDelivery: { enabled: true, zones: [], defaultFeeCOP: null },
    pickup: { enabled: true, pointDescription: null },
  },
  paymentMethods: [],
  customerPhoneField: 'optional',
  maxUnitsPerProduct: 99,
  socials: { instagram: null, tiktok: null, facebook: null },
  contact: { email: null, phoneDisplay: null },
  legal: { legalName: null, taxId: null, address: null, email: null, policiesUpdatedAt: null },
  siteUrl: env.siteUrl || null,
};

/** Lista de datos pendientes, para mostrarla en modo desarrollo y en el informe. */
export function pendingBusinessFields(cfg: BusinessConfig = business): string[] {
  const p: string[] = [];
  if (!cfg.whatsappNumber) p.push('Número de WhatsApp (VITE_WHATSAPP_NUMBER)');
  if (!cfg.city) p.push('Ciudad de operación');
  if (cfg.delivery.homeDelivery.enabled && cfg.delivery.homeDelivery.zones.length === 0 && cfg.delivery.homeDelivery.defaultFeeCOP === null)
    p.push('Zonas o tarifas de domicilio');
  if (cfg.delivery.pickup.enabled && !cfg.delivery.pickup.pointDescription) p.push('Punto de recogida');
  if (!cfg.hours) p.push('Horario de atención');
  if (cfg.paymentMethods.length === 0) p.push('Métodos de pago');
  if (!cfg.socials.instagram && !cfg.socials.tiktok && !cfg.socials.facebook) p.push('Redes sociales');
  if (!cfg.contact.email && !cfg.contact.phoneDisplay) p.push('Datos de contacto');
  if (!cfg.legal.legalName || !cfg.legal.taxId || !cfg.legal.address) p.push('Razón social, NIT y dirección (políticas)');
  if (!cfg.siteUrl) p.push('Dominio del sitio (VITE_SITE_URL)');
  return p;
}
