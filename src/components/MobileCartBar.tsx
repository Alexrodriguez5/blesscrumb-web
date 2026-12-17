import { formatCOP } from '../lib/money';
import { useCart } from '../state/CartContext';
import { BagIcon } from './Icons';
import './MobileCartBar.css';

/** Barra inferior en móvil: el pedido siempre a la mano, al alcance del pulgar. */
export function MobileCartBar() {
  const { summary, open, isOpen } = useCart();
  const visible = summary.units > 0 && !isOpen;
  return (
    <div className={`mobile-cart-bar ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <button type="button" className="mcb-btn" onClick={open} tabIndex={visible ? 0 : -1} data-cart-target-mobile>
        <span className="mcb-count">
          <BagIcon size={20} /> {summary.units}
        </span>
        <span className="mcb-label">Ver mi pedido</span>
        <span className="mcb-total">{formatCOP(summary.subtotal)}</span>
      </button>
    </div>
  );
}
