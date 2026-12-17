import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { catalog as defaultCatalog, type Product } from '../catalog';
import { business } from '../config/business';
import { cartReducer, emptyCart, sanitizeCart, summarize, type CartAction, type CartState, type CartSummary } from '../lib/cart';

const STORAGE_KEY = 'blesscrumb.cart.v1';

interface CartContextValue {
  state: CartState;
  summary: CartSummary;
  catalog: Product[];
  add: (productId: string, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  quantityOf: (productId: string) => number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  /** Mensaje para lectores de pantalla (aria-live). */
  announcement: string;
  announce: (msg: string) => void;
  /** Cambia cada vez que se agrega algo: dispara la animación del contador. */
  bump: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(catalog: Product[]): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCart;
    return sanitizeCart(JSON.parse(raw), { catalog, maxUnitsPerProduct: business.maxUnitsPerProduct });
  } catch {
    return emptyCart;
  }
}

export function CartProvider({ children, catalog = defaultCatalog }: { children: ReactNode; catalog?: Product[] }) {
  const rules = useMemo(() => ({ catalog, maxUnitsPerProduct: business.maxUnitsPerProduct }), [catalog]);
  const [state, dispatch] = useReducer(
    (s: CartState, a: CartAction) => cartReducer(s, a, rules),
    emptyCart,
  );
  // El carrito guardado se lee después de montar: así el HTML pre-renderizado y
  // el primer render del navegador coinciden (hidratación sin diferencias).
  const hydrated = useRef(false);
  const [isOpen, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [bump, setBump] = useState(0);
  useEffect(() => {
    dispatch({ type: 'hydrate', state: readStorage(catalog) });
  }, [catalog]);

  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    try {
      if (state.lines.length === 0) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* almacenamiento no disponible (modo privado): el carrito sigue en memoria */
    }
  }, [state]);

  // Sincroniza entre pestañas.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      dispatch({ type: 'hydrate', state: readStorage(catalog) });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [catalog]);

  const summary = useMemo(() => summarize(state, catalog), [state, catalog]);

  const announce = useCallback((msg: string) => {
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(msg));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      state,
      summary,
      catalog,
      add: (productId, quantity) => {
        dispatch({ type: 'add', productId, quantity });
        setBump((b) => b + 1);
      },
      setQuantity: (productId, quantity) => dispatch({ type: 'setQuantity', productId, quantity }),
      remove: (productId) => dispatch({ type: 'remove', productId }),
      clear: () => dispatch({ type: 'clear' }),
      quantityOf: (productId) => state.lines.find((l) => l.productId === productId)?.quantity ?? 0,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      announcement,
      announce,
      bump,
    }),
    [state, summary, catalog, isOpen, announcement, announce, bump],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return ctx;
}
