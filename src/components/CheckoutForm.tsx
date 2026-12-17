import { asset } from '../lib/asset';
import { useId, useMemo, useRef, useState } from 'react';
import { business } from '../config/business';
import { env } from '../config/env';
import { formatCOP } from '../lib/money';
import { availableDeliveryModes, deliveryFee, validateCustomer, type CustomerData, type FieldErrors } from '../lib/order';
import { buildOrderMessage, buildOrderPayload, buildWhatsAppUrl } from '../lib/whatsapp';
import { useCart } from '../state/CartContext';
import { WhatsAppIcon } from './Icons';

interface Props {
  value: CustomerData;
  onChange: (v: CustomerData) => void;
  onSent: (url: string) => void;
}

export function CheckoutForm({ value: d, onChange, onSent }: Props) {
  const { summary } = useCart();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [tried, setTried] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const modes = availableDeliveryModes(business);
  const zones = business.delivery.homeDelivery.zones;
  const fee = deliveryFee(d, business);
  const canSend = !!business.whatsappNumber || env.demoMode;

  const set = <K extends keyof CustomerData>(k: K, v: CustomerData[K]) => {
    const next = { ...d, [k]: v };
    onChange(next);
    if (tried) setErrors(validateCustomer(next, business));
  };

  const total = useMemo(() => (fee === null ? null : summary.subtotal + fee), [fee, summary.subtotal]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const errs = validateCustomer(d, business);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (summary.lines.length === 0 || !canSend) return;
    const payload = buildOrderPayload(summary, d, business, env.demoMode);
    const url = buildWhatsAppUrl(business.whatsappNumber, buildOrderMessage(payload, business), env.demoMode);
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
    onSent(url);
  };

  const err = (k: keyof CustomerData) =>
    errors[k] ? (
      <p className="f-error" id={id(`${k}-err`)}>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof CustomerData) => ({
    'aria-invalid': errors[k] ? (true as const) : undefined,
    'aria-describedby': errors[k] ? id(`${k}-err`) : undefined,
  });

  return (
    <form ref={formRef} className="cd-body checkout" onSubmit={submit} noValidate>
      <div className="f-field">
        <label htmlFor={id('name')}>Tu nombre</label>
        <input id={id('name')} autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} maxLength={60} {...a11y('name')} />
        {err('name')}
      </div>

      {business.customerPhoneField !== 'hidden' && (
        <div className="f-field">
          <label htmlFor={id('phone')}>
            Teléfono de contacto {business.customerPhoneField === 'optional' && <span className="f-opt">(opcional)</span>}
          </label>
          <input id={id('phone')} type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={(e) => set('phone', e.target.value)} maxLength={20} {...a11y('phone')} />
          {err('phone')}
        </div>
      )}

      <fieldset className="f-field f-delivery" {...a11y('delivery')}>
        <legend>¿Cómo lo recibes?</legend>
        <div className="f-options">
          {modes.includes('domicilio') && (
            <label className={`f-option ${d.delivery === 'domicilio' ? 'is-on' : ''}`}>
              <input type="radio" name={id('delivery')} value="domicilio" checked={d.delivery === 'domicilio'} onChange={() => set('delivery', 'domicilio')} />
              <span className="f-option-title">Domicilio</span>
              <span className="f-option-sub">Te lo llevamos</span>
            </label>
          )}
          {modes.includes('recoger') && (
            <label className={`f-option ${d.delivery === 'recoger' ? 'is-on' : ''}`}>
              <input type="radio" name={id('delivery')} value="recoger" checked={d.delivery === 'recoger'} onChange={() => set('delivery', 'recoger')} />
              <span className="f-option-title">Recoger</span>
              <span className="f-option-sub">{business.delivery.pickup.pointDescription ?? 'En un punto acordado'}</span>
            </label>
          )}
        </div>
        {err('delivery')}
      </fieldset>

      {d.delivery === 'domicilio' && (
        <div className="f-reveal">
          <div className="f-field">
            <label htmlFor={id('address')}>Dirección</label>
            <input id={id('address')} autoComplete="street-address" value={d.address} onChange={(e) => set('address', e.target.value)} maxLength={120} placeholder="Calle, número, apto o casa" {...a11y('address')} />
            {err('address')}
          </div>
          <div className="f-field">
            <label htmlFor={id('neighborhood')}>Barrio</label>
            {zones.length > 0 ? (
              <select id={id('neighborhood')} value={d.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} {...a11y('neighborhood')}>
                <option value="">Elige tu barrio</option>
                {zones.map((z) => (
                  <option key={z.name} value={z.name}>
                    {z.name} {z.feeCOP !== null ? `· ${formatCOP(z.feeCOP)}` : '· tarifa por confirmar'}
                  </option>
                ))}
              </select>
            ) : (
              <input id={id('neighborhood')} value={d.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} maxLength={60} {...a11y('neighborhood')} />
            )}
            {err('neighborhood')}
          </div>
        </div>
      )}

      {business.paymentMethods.length > 0 && (
        <div className="f-field">
          <label htmlFor={id('pay')}>Método de pago</label>
          <select id={id('pay')} value={d.paymentMethod} onChange={(e) => set('paymentMethod', e.target.value)} {...a11y('paymentMethod')}>
            <option value="">Elige cómo pagas</option>
            {business.paymentMethods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {err('paymentMethod')}
        </div>
      )}

      <div className="f-field">
        <label htmlFor={id('notes')}>
          Observaciones <span className="f-opt">(opcional)</span>
        </label>
        <textarea id={id('notes')} rows={2} value={d.notes} onChange={(e) => set('notes', e.target.value)} maxLength={300} placeholder="Ej.: es un regalo, timbre dañado…" {...a11y('notes')} />
        {err('notes')}
      </div>

      <div className="cd-summary">
        <div className="cd-row">
          <span>Subtotal</span>
          <span>{formatCOP(summary.subtotal)}</span>
        </div>
        {d.delivery === 'domicilio' && (
          <div className="cd-row">
            <span>Domicilio</span>
            <span>{fee === null ? 'Por confirmar' : formatCOP(fee)}</span>
          </div>
        )}
        <div className="cd-row cd-total">
          <span>Total</span>
          <strong>{total === null ? `${formatCOP(summary.subtotal)} + domicilio` : formatCOP(total)}</strong>
        </div>
        {d.delivery === 'domicilio' && fee === null && <p className="cd-note">El valor del domicilio te lo confirmamos por WhatsApp.</p>}

        <label className="f-check">
          <input type="checkbox" checked={d.acceptsPrivacy} onChange={(e) => set('acceptsPrivacy', e.target.checked)} {...a11y('acceptsPrivacy')} />
          <span>
            Autorizo usar mis datos solo para gestionar este pedido, según la{' '}
            <a href={asset('legal/privacidad/')} target="_blank" rel="noopener">
              política de tratamiento de datos
            </a>
            .
          </span>
        </label>
        {err('acceptsPrivacy')}

        {canSend ? (
          <button type="submit" className="btn btn-block cd-send">
            <WhatsAppIcon /> Enviar pedido por WhatsApp
          </button>
        ) : (
          <p className="cd-blocked" role="status">
            Los pedidos en línea abren muy pronto. Falta configurar el número de WhatsApp de la tienda.
          </p>
        )}
        <p className="cd-note">Se abrirá WhatsApp con tu pedido escrito. Solo tienes que pulsar enviar.</p>
      </div>
    </form>
  );
}
