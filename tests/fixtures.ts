import { products } from '../src/catalog/products';
import type { Product } from '../src/catalog';
import type { BusinessConfig } from '../src/config/business';
import { business } from '../src/config/business';

/** Catálogo de prueba: los productos oficiales con precios de prueba. */
export const priced: Product[] = products.map((p, i) => ({ ...p, priceCOP: [9500, 10500, 10000][i]! }));

export const cfg = (over: Partial<BusinessConfig> = {}): BusinessConfig => ({ ...business, whatsappNumber: '573001234567', ...over });
