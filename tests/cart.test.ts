import { describe, expect, it } from 'vitest';
import { cartReducer, emptyCart, sanitizeCart, summarize, type CartAction, type CartState } from '../src/lib/cart';
import { products } from '../src/catalog/products';
import { priced } from './fixtures';

const rules = { catalog: priced, maxUnitsPerProduct: 99 };
const run = (actions: CartAction[], s: CartState = emptyCart) => actions.reduce((st, a) => cartReducer(st, a, rules), s);

describe('carrito', () => {
  it('agrega y suma cantidades del mismo producto', () => {
    const s = run([
      { type: 'add', productId: 'oreo-arequipe', quantity: 2 },
      { type: 'add', productId: 'oreo-arequipe', quantity: 3 },
    ]);
    expect(s.lines).toEqual([{ productId: 'oreo-arequipe', quantity: 5 }]);
  });

  it('rechaza cantidades negativas, cero y no numéricas', () => {
    expect(run([{ type: 'add', productId: 'oreo-arequipe', quantity: -3 }]).lines).toEqual([]);
    expect(run([{ type: 'add', productId: 'oreo-arequipe', quantity: 0 }]).lines).toEqual([]);
    expect(run([{ type: 'add', productId: 'oreo-arequipe', quantity: Number.NaN }]).lines).toEqual([]);
  });

  it('rechaza productos inexistentes', () => {
    expect(run([{ type: 'add', productId: 'red-velvet', quantity: 1 }]).lines).toEqual([]);
  });

  it('rechaza productos sin precio', () => {
    const s = [{ type: 'add', productId: 'oreo-arequipe', quantity: 1 } as CartAction].reduce(
      (st, a) => cartReducer(st, a, { catalog: products.map((p) => ({ ...p, priceCOP: null })), maxUnitsPerProduct: 99 }),
      emptyCart,
    );
    expect(s.lines).toEqual([]);
  });

  it('rechaza productos agotados', () => {
    const cat = priced.map((p) => (p.id === 'oreo-arequipe' ? { ...p, availability: 'sold_out' as const } : p));
    const s = cartReducer(emptyCart, { type: 'add', productId: 'oreo-arequipe', quantity: 1 }, { catalog: cat, maxUnitsPerProduct: 99 });
    expect(s.lines).toEqual([]);
  });

  it('cambiar la cantidad a 0 o menos elimina la línea, y respeta el máximo', () => {
    let s = run([{ type: 'add', productId: 'dark-chocolate-arequipe', quantity: 2 }]);
    s = run([{ type: 'setQuantity', productId: 'dark-chocolate-arequipe', quantity: 500 }], s);
    expect(s.lines[0]!.quantity).toBe(99);
    s = run([{ type: 'setQuantity', productId: 'dark-chocolate-arequipe', quantity: -1 }], s);
    expect(s.lines).toEqual([]);
  });

  it('elimina y vacía', () => {
    let s = run([
      { type: 'add', productId: 'oreo-arequipe', quantity: 1 },
      { type: 'add', productId: 'white-chocolate-arequipe', quantity: 1 },
      { type: 'remove', productId: 'oreo-arequipe' },
    ]);
    expect(s.lines.map((l) => l.productId)).toEqual(['white-chocolate-arequipe']);
    s = run([{ type: 'clear' }], s);
    expect(s.lines).toEqual([]);
  });

  it('calcula subtotal y unidades', () => {
    const s = run([
      { type: 'add', productId: 'oreo-arequipe', quantity: 2 },
      { type: 'add', productId: 'dark-chocolate-arequipe', quantity: 1 },
      { type: 'add', productId: 'white-chocolate-arequipe', quantity: 3 },
    ]);
    const sum = summarize(s, priced);
    expect(sum.units).toBe(6);
    expect(sum.subtotal).toBe(2 * 9500 + 10500 + 3 * 10000);
  });

  it('limpia datos guardados corruptos o manipulados', () => {
    const dirty = {
      lines: [
        { productId: 'oreo-arequipe', quantity: '3' },
        { productId: 'oreo-arequipe', quantity: 2 },
        { productId: 'falsa', quantity: 4 },
        { productId: 'dark-chocolate-arequipe', quantity: -9 },
        null,
        { quantity: 2 },
      ],
    };
    expect(sanitizeCart(dirty, rules).lines).toEqual([{ productId: 'oreo-arequipe', quantity: 5 }]);
    expect(sanitizeCart('basura', rules)).toEqual(emptyCart);
  });
});
