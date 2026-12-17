import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { business } from '../config/business';
import { env } from '../config/env';
import { usesDemoPrices } from '../catalog';
import { formatCOP } from '../lib/money';
import { emptyCustomer, type CustomerData } from '../lib/order';
import { useCart } from '../state/CartContext';
import { CheckoutForm } from './CheckoutForm';
import { BackIcon, CloseIcon, TrashIcon, ArrowIcon } from './Icons';
import { Blessy } from './Logo';
import { QuantityStepper } from './QuantityStepper';
import './CartDrawer.css';

type Step = 'cart' | 'details' | 'sent';

export function CartDrawer() {
  const { isOpen, close, summary, setQuantity, remove, clear, announce } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<Step>('cart');
  const [customer, setCustomer] = useState<CustomerData>(emptyCustomer);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (isOpen && !d.open) {
      d.showModal();
      document.documentElement.classList.add('has-dialog');
    } else if (!isOpen && d.open) {
      d.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    titleRef.current?.focus();
  }, [step, isOpen]);

  // Si el carrito queda vacío mientras se llenan datos, volver al primer paso.
  useEffect(() => {
    if (summary.units === 0 && step === 'details') setStep('cart');
  }, [summary.units, step]);

  const onClose = () => {
    document.documentElement.classList.remove('has-dialog');
    close();
    if (step === 'sent') setStep('cart');
  };

  const titles: Record<Step, string> = { cart: 'Tu pedido', details: 'Tus datos', sent: 'Casi listo' };

  return (
    <dialog
      ref={dialog}
      className="cart-drawer"
      aria-labelledby="cart-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="cd-panel">
        <header className="cd-head">
          {step === 'details' ? (
            <button type="button" className="cd-icon-btn" onClick={() => setStep('cart')} aria-label="Volver a tu pedido">
              <BackIcon />
            </button>
          ) : (
            <span className="cd-head-blessy" aria-hidden="true">
              <Blessy size={34} variant="reducido" />
            </span>
          )}
          <h2 id="cart-title" ref={titleRef} tabIndex={-1}>
            {titles[step]}
          </h2>
          <ol className="cd-steps" aria-label="Pasos">
            {(['cart', 'details', 'sent'] as Step[]).map((s, i) => (
              <li key={s} className={s === step ? 'is-current' : ''} aria-current={s === step ? 'step' : undefined}>
                <span className="sr-only">Paso {i + 1}: {titles[s]}</span>
              </li>
            ))}
          </ol>
          <button type="button" className="cd-icon-btn" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </header>

        {env.demoMode && <p className="cd-demo">Modo demostración{usesDemoPrices ? ': precios de ejemplo' : ''}.</p>}

        {step === 'cart' && (
          <div className="cd-body">
            {summary.lines.length === 0 ? (
              <div className="cd-empty">
                <Blessy size={120} className="cd-empty-blessy" />
                <p className="cd-empty-title">Tu caja está vacía.</p>
                <p>Blessy está esperando la primera miga.</p>
                <a href="#galletas" className="btn" onClick={onClose}>
                  Ver galletas
                </a>
              </div>
            ) : (
              <>
                <ul className="cd-lines">
                  {summary.lines.map((l) => (
                    <li key={l.product.id} className="cd-line">
                      <img src={l.product.images[0] ? `${l.product.images[0].base}-400.webp` : asset('brand/icono-galleta.svg')} width={72} height={72} alt="" />
                      <div className="cd-line-info">
                        <p className="cd-line-name">{l.product.name}</p>
                        <p className="cd-line-unit">{formatCOP(l.product.priceCOP)} c/u · {l.product.filling ? `relleno de ${l.product.filling.toLowerCase()}` : 'sin relleno'}</p>
                        <div className="cd-line-ctrl">
                          <QuantityStepper
                            size="s"
                            value={l.quantity}
                            max={business.maxUnitsPerProduct}
                            onChange={(v) => setQuantity(l.product.id, v)}
                            label={`Cantidad de ${l.product.name}`}
                          />
                          <button
                            type="button"
                            className="cd-remove"
                            onClick={() => {
                              remove(l.product.id);
                              announce(`Quitaste ${l.product.name} de tu pedido.`);
                            }}
                            aria-label={`Quitar ${l.product.name}`}
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </div>
                      <p className="cd-line-total">{formatCOP(l.lineTotal)}</p>
                    </li>
                  ))}
                </ul>
                <div className="cd-summary">
                  <div className="cd-row">
                    <span>Subtotal ({summary.units} {summary.units === 1 ? 'galleta' : 'galletas'})</span>
                    <strong>{formatCOP(summary.subtotal)}</strong>
                  </div>
                  <p className="cd-note">La entrega la eliges en el siguiente paso.</p>
                  <button type="button" className="btn btn-block" onClick={() => setStep('details')}>
                    Continuar <ArrowIcon className="arrow" />
                  </button>
                  <a href="#galletas" className="cd-keep" onClick={onClose}>
                    Seguir viendo galletas
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        {step === 'details' && (
          <CheckoutForm
            value={customer}
            onChange={setCustomer}
            onSent={(url) => {
              setSentUrl(url);
              setStep('sent');
            }}
          />
        )}

        {step === 'sent' && (
          <div className="cd-body cd-sent">
            <Blessy size={130} className="cd-sent-blessy" />
            <p className="cd-sent-title">Abrimos WhatsApp con tu pedido.</p>
            <p>
              Revisa el mensaje y <strong>pulsa enviar</strong> en WhatsApp. Tu pedido queda hecho cuando te respondamos por allá.
            </p>
            {sentUrl && (
              <a className="btn btn-ghost btn-block" href={sentUrl} target="_blank" rel="noopener noreferrer">
                ¿No se abrió? Abrir WhatsApp otra vez
              </a>
            )}
            <button
              type="button"
              className="btn btn-block"
              onClick={() => {
                clear();
                setCustomer(emptyCustomer);
                announce('Vaciamos tu pedido. ¡Gracias!');
                onClose();
              }}
            >
              Ya lo envié, vaciar mi pedido
            </button>
            <button type="button" className="cd-keep" onClick={() => setStep('cart')}>
              Volver a mi pedido
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
