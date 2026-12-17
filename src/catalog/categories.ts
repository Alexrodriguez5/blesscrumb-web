import { asset } from '../lib/asset';
import type { Category } from './types';

export const categories: Category[] = [
  { id: 'galletas', name: 'Galletas', active: true, icon: asset('brand/icono-galleta.svg') },
  { id: 'panaderia', name: 'Panadería', active: false, icon: asset('brand/icono-pan.svg') },
  { id: 'tortas', name: 'Tortas', active: false, icon: asset('brand/icono-torta.svg') },
  { id: 'postres', name: 'Postres', active: false, icon: asset('brand/icono-postre.svg') },
  { id: 'temporada', name: 'De temporada', active: false, icon: asset('brand/icono-temporada.svg') },
  { id: 'regalos', name: 'Regalos', active: false, icon: asset('brand/icono-regalo.svg') },
];
