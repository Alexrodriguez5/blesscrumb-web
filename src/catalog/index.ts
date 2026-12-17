import { env } from '../config/env';
import { categories } from './categories';
import { DEMO_PRICES_COP } from './demo';
import { products as baseProducts } from './products';
import type { Product } from './types';

export type { Product, Category, CategoryId, Availability, ProductImage } from './types';
export { categories };

export function applyDemoPrices(list: Product[]): Product[] {
  return list.map((p) => ({ ...p, priceCOP: p.priceCOP ?? DEMO_PRICES_COP[p.id] ?? null }));
}

/** Catálogo efectivo (con precios de ejemplo solo en modo demostración). */
export const catalog: Product[] = env.demoMode ? applyDemoPrices(baseProducts) : baseProducts;

/** `true` si alguna galleta muestra un precio de ejemplo (solo en modo demostración). */
export const usesDemoPrices = env.demoMode && baseProducts.some((p) => p.priceCOP === null);

export const activeCategories = categories.filter((c) => c.active);
export const upcomingCategories = categories.filter((c) => !c.active);

/** Productos visibles en la tienda: de categorías activas y no ocultos. */
export function visibleProducts(list: Product[] = catalog): Product[] {
  const active = new Set(activeCategories.map((c) => c.id));
  return list.filter((p) => active.has(p.category) && p.availability !== 'hidden');
}

/** Un producto se puede pedir si existe, está disponible y tiene precio válido. */
export function isOrderable(p: Product | undefined): p is Product & { priceCOP: number } {
  return !!p && p.availability === 'available' && typeof p.priceCOP === 'number' && Number.isFinite(p.priceCOP) && p.priceCOP > 0;
}

export function findProduct(id: string, list: Product[] = catalog): Product | undefined {
  return list.find((p) => p.id === id);
}
