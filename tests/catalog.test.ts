import { describe, expect, it } from 'vitest';
import { products } from '../src/catalog/products';
import { categories } from '../src/catalog/categories';
import { isOrderable, visibleProducts, applyDemoPrices } from '../src/catalog';

describe('catálogo oficial', () => {
  it('tiene exactamente las cuatro galletas', () => {
    expect(products.map((p) => p.name)).toEqual(['Oreo & Arequipe', 'Dark Chocolate & Arequipe', 'White Chocolate & Arequipe', 'Avena']);
  });

  it('la de avena no tiene relleno, cuesta $ 4.000 y no usa fotos de otras galletas', () => {
    const avena = products.find((p) => p.id === 'avena')!;
    expect(avena.filling).toBeNull();
    expect(avena.description).toMatch(/sin relleno/);
    expect(avena.priceCOP).toBe(4000);
    expect(isOrderable(avena)).toBe(true);
    expect(avena.images).toEqual([]);
  });

  it('las tres llevan relleno de arequipe y el chocolate no es el relleno', () => {
    for (const p of products.slice(0, 3)) {
      expect(p.filling).toBe('Arequipe');
      expect(p.description).toMatch(/relleno de arequipe/);
      expect(p.description).not.toMatch(/relleno de chocolate/i);
    }
    expect(products[1]!.highlight).toMatch(/chocolate negro/);
    expect(products[2]!.highlight).toMatch(/chocolate blanco/);
    expect(products[0]!.highlight).toMatch(/Oreo/);
  });

  it('cada producto usa solo fotos de su propia fila', () => {
    const prefix = { 'oreo-arequipe': 'oreo-', 'dark-chocolate-arequipe': 'dark-', 'white-chocolate-arequipe': 'white-' } as const;
    for (const p of products.slice(0, 3)) {
      const pre = prefix[p.id as keyof typeof prefix];
      expect(p.images.length).toBe(3);
      p.images.forEach((im) => expect(im.base).toContain(`/products/${pre}`));
    }
  });

  it('usa los precios definidos por David: $ 5.000 las de arequipe', () => {
    products.slice(0, 3).forEach((p) => expect(p.priceCOP).toBe(5000));
    products.forEach((p) => expect(isOrderable(p)).toBe(true));
  });

  it('solo la categoría galletas está activa', () => {
    expect(categories.filter((c) => c.active).map((c) => c.id)).toEqual(['galletas']);
    expect(visibleProducts(products).every((p) => p.category === 'galletas')).toBe(true);
  });

  it('los precios de ejemplo solo llenan precios vacíos', () => {
    const demo = applyDemoPrices(products.map((p, i) => (i === 0 ? { ...p, priceCOP: null } : p)));
    expect(demo[0]!.priceCOP).toBe(9500);
    expect(demo[1]!.priceCOP).toBe(5000);
  });
});
