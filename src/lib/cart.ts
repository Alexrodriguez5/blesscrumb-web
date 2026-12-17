import { isOrderable, type Product } from '../catalog';

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface CartState {
  lines: CartLine[];
}

export type CartAction =
  | { type: 'add'; productId: string; quantity: number }
  | { type: 'setQuantity'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'clear' }
  | { type: 'hydrate'; state: CartState };

export interface CartRules {
  catalog: Product[];
  maxUnitsPerProduct: number;
}

export const emptyCart: CartState = { lines: [] };

function toQty(n: unknown, max: number): number {
  const v = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.min(max, Math.max(0, Math.floor(v)));
}

/** Limpia un estado (p. ej. leído de localStorage): quita productos inexistentes, sin precio o agotados. */
export function sanitizeCart(input: unknown, rules: CartRules): CartState {
  const raw = (input as CartState | null)?.lines;
  if (!Array.isArray(raw)) return emptyCart;
  const merged = new Map<string, number>();
  for (const l of raw) {
    if (!l || typeof l.productId !== 'string') continue;
    const product = rules.catalog.find((p) => p.id === l.productId);
    if (!isOrderable(product)) continue;
    const q = toQty(l.quantity, rules.maxUnitsPerProduct);
    if (q <= 0) continue;
    merged.set(l.productId, Math.min(rules.maxUnitsPerProduct, (merged.get(l.productId) ?? 0) + q));
  }
  return { lines: [...merged].map(([productId, quantity]) => ({ productId, quantity })) };
}

export function cartReducer(state: CartState, action: CartAction, rules: CartRules): CartState {
  switch (action.type) {
    case 'add': {
      const product = rules.catalog.find((p) => p.id === action.productId);
      if (!isOrderable(product)) return state;
      const add = toQty(action.quantity, rules.maxUnitsPerProduct);
      if (add <= 0) return state;
      const existing = state.lines.find((l) => l.productId === action.productId);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.productId === action.productId ? { ...l, quantity: Math.min(rules.maxUnitsPerProduct, l.quantity + add) } : l,
          ),
        };
      }
      return { lines: [...state.lines, { productId: action.productId, quantity: add }] };
    }
    case 'setQuantity': {
      if (!state.lines.some((l) => l.productId === action.productId)) return state;
      const q = toQty(action.quantity, rules.maxUnitsPerProduct);
      if (q <= 0) return { lines: state.lines.filter((l) => l.productId !== action.productId) };
      return { lines: state.lines.map((l) => (l.productId === action.productId ? { ...l, quantity: q } : l)) };
    }
    case 'remove':
      return { lines: state.lines.filter((l) => l.productId !== action.productId) };
    case 'clear':
      return emptyCart;
    case 'hydrate':
      return sanitizeCart(action.state, rules);
  }
}

export interface PricedLine {
  product: Product & { priceCOP: number };
  quantity: number;
  lineTotal: number;
}

export interface CartSummary {
  lines: PricedLine[];
  units: number;
  subtotal: number;
}

export function summarize(state: CartState, catalog: Product[]): CartSummary {
  const lines: PricedLine[] = [];
  for (const l of state.lines) {
    const product = catalog.find((p) => p.id === l.productId);
    if (!isOrderable(product) || l.quantity <= 0) continue;
    lines.push({ product, quantity: l.quantity, lineTotal: product.priceCOP * l.quantity });
  }
  return {
    lines,
    units: lines.reduce((a, l) => a + l.quantity, 0),
    subtotal: lines.reduce((a, l) => a + l.lineTotal, 0),
  };
}
