import { asset } from '../lib/asset';
import type { Product } from './types';

/**
 * CATÁLOGO OFICIAL · Las galletas que BlessCrumb vende hoy.
 * Oreo, chocolate negro y chocolate blanco llevan RELLENO DE AREQUIPE.
 * La de avena NO lleva relleno. El chocolate negro, el
 * chocolate blanco y la Oreo son la masa y la decoración, no el relleno.
 *
 * PRECIOS: escribe el valor en pesos (sin puntos) en `priceCOP`.
 * Mientras sea `null`, la galleta se ve pero no se puede pedir.
 *
 * Para agregar una galleta o una categoría nueva: añade un objeto
 * aquí (o en otro archivo) y actívala en categories.ts.
 */
export const products: Product[] = [
  {
    id: 'oreo-arequipe',
    category: 'galletas',
    name: 'Oreo & Arequipe',
    tagline: 'La que se roba la caja.',
    description: 'Galleta artesanal con trozos de Oreo y relleno de arequipe.',
    filling: 'Arequipe',
    highlight: 'Trozos de Oreo',
    priceCOP: 5000,
    availability: 'available',
    accent: 'tinta',
    images: [
      { base: asset('images/products/oreo-3'), alt: 'Galleta Oreo & Arequipe con media galleta Oreo encima' },
      { base: asset('images/products/oreo-2'), alt: 'Galleta Oreo & Arequipe vista desde arriba, con trozo de Oreo en el centro' },
      { base: asset('images/products/oreo-1'), alt: 'Galleta Oreo & Arequipe con varios trozos de Oreo en la superficie' },
    ],
  },
  {
    id: 'dark-chocolate-arequipe',
    category: 'galletas',
    name: 'Dark Chocolate & Arequipe',
    tagline: 'Intensa por fuera, dulce por dentro.',
    description: 'Galleta artesanal con chocolate negro y relleno de arequipe.',
    filling: 'Arequipe',
    highlight: 'Trozos de chocolate negro',
    priceCOP: 5000,
    availability: 'available',
    accent: 'chocolate',
    images: [
      { base: asset('images/products/dark-2'), alt: 'Galleta Dark Chocolate & Arequipe con trozos de chocolate negro' },
      { base: asset('images/products/dark-1'), alt: 'Galleta Dark Chocolate & Arequipe con trozos grandes de chocolate negro' },
      { base: asset('images/products/dark-3'), alt: 'Galleta Dark Chocolate & Arequipe dorada con chips de chocolate negro' },
    ],
  },
  {
    id: 'white-chocolate-arequipe',
    category: 'galletas',
    name: 'White Chocolate & Arequipe',
    tagline: 'Suave, dorada y muy de antojo.',
    description: 'Galleta artesanal con chocolate blanco y relleno de arequipe.',
    filling: 'Arequipe',
    highlight: 'Trozos de chocolate blanco',
    priceCOP: 5000,
    availability: 'available',
    accent: 'piedra',
    images: [
      { base: asset('images/products/white-3'), alt: 'Galleta White Chocolate & Arequipe con trozos de chocolate blanco' },
      { base: asset('images/products/white-2'), alt: 'Galleta White Chocolate & Arequipe dorada con chocolate blanco encima' },
      { base: asset('images/products/white-1'), alt: 'Galleta White Chocolate & Arequipe con trozos de chocolate blanco en el borde' },
    ],
  },
  {
    id: 'avena',
    category: 'galletas',
    name: 'Avena',
    tagline: 'La clásica de siempre.',
    description: 'Galleta artesanal de avena, sin relleno.',
    filling: null,
    highlight: 'Hecha con avena',
    priceCOP: 4000,
    availability: 'available',
    accent: 'caramelo',
    // Aún no hay foto real de la galleta de avena: la tarjeta muestra el ícono
    // oficial de galleta. Cuando haya foto, agrega aquí avena-1 (400 y 720).
    images: [],
  },
];
