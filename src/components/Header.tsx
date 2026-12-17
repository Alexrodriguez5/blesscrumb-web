import { useEffect, useRef, useState } from 'react';
import { useCart } from '../state/CartContext';
import { formatCOP } from '../lib/money';
import { BagIcon, CloseIcon, MenuIcon } from './Icons';
import { Logo } from './Logo';
import './Header.css';

const NAV = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#galletas', label: 'Nuestras galletas' },
  { href: '#esencia', label: 'Nuestra esencia' },
  { href: '#contacto', label: 'Contacto' },
];

export function Header() {
  const { summary, open, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [pulse, setPulse] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!bump) return;
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 650);
    return () => clearTimeout(t);
  }, [bump]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  const count = summary.units;

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menu ? 'menu-open' : ''}`}>
      <div className="container header-inner">
        <a href="#inicio" className="header-logo" aria-label="BlessCrumb, ir al inicio">
          <Logo width={184} alt="" />
        </a>

        <nav aria-label="Principal" className="header-nav" id="menu-principal">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setMenu(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#galletas" className="btn btn-gold nav-cta-mobile" onClick={() => setMenu(false)}>
            Quiero mis galletas
          </a>
        </nav>

        <div className="header-actions">
          <button type="button" className={`cart-btn ${pulse ? 'is-pulse' : ''}`} onClick={open} data-cart-target>
            <BagIcon />
            <span className="cart-btn-text">Tu pedido</span>{' '}
            <span className={`cart-count ${count ? 'has-items' : ''}`}>{count}</span>{' '}
            <span className="sr-only">{count === 1 ? 'galleta' : 'galletas'}</span>
          </button>
          {count > 0 ? (
            <button type="button" className="btn header-cta" onClick={open}>
              Pedir · {formatCOP(summary.subtotal)}
            </button>
          ) : (
            <a href="#galletas" className="btn header-cta">
              Hacer pedido
            </a>
          )}
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            aria-expanded={menu}
            aria-controls="menu-principal"
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
