/**
 * Lectura centralizada de variables de entorno públicas (prefijo VITE_).
 * Nada de lo que hay aquí es secreto: todo termina en el navegador.
 * Nunca pongas tokens ni claves de API en variables VITE_.
 */
const raw = import.meta.env;

export const env = {
  whatsappNumber: (raw.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  siteUrl: (raw.VITE_SITE_URL ?? '').replace(/\/$/, ''),
  demoMode: raw.VITE_DEMO_MODE === 'true',
  isDev: raw.DEV,
} as const;
