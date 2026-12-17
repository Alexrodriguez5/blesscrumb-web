export type CategoryId = 'galletas' | 'panaderia' | 'tortas' | 'postres' | 'temporada' | 'regalos';

export interface Category {
  id: CategoryId;
  name: string;
  /** `true` solo cuando la categoría se vende hoy. Las demás se muestran como «próximamente». */
  active: boolean;
  /** Ícono oficial del manual (public/brand). */
  icon: string;
}

export type Availability = 'available' | 'sold_out' | 'hidden';

export interface ProductImage {
  /** Ruta base sin sufijo de tamaño; se sirven -400.webp y -720.webp. */
  base: string;
  alt: string;
}

export interface Product {
  /** Identificador estable. Se guarda en el carrito: no lo cambies después de publicar. */
  id: string;
  category: CategoryId;
  name: string;
  /** Frase corta para la tarjeta. */
  tagline: string;
  description: string;
  /** Relleno. Las tres galletas de chocolate/Oreo llevan arequipe; `null` = sin relleno (avena). */
  filling: string | null;
  /** Ingrediente que diferencia la galleta (no es el relleno). */
  highlight: string;
  /** Precio por unidad en pesos colombianos. `null` = sin precio: no se puede pedir. */
  priceCOP: number | null;
  availability: Availability;
  images: ProductImage[];
  /** Color de acento de la tarjeta (token de la paleta oficial). */
  accent: 'tinta' | 'chocolate' | 'piedra' | 'caramelo';
  /** Secuencia opcional de fotos 360° (≥ 12 cuadros) para la vista giratoria. */
  spinFrames?: string[];
}
