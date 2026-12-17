import { business } from '../config/business';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { formatCOP } from '../lib/money';
import { useCart } from '../state/CartContext';
import { WhatsAppIcon } from './Icons';
import './Contact.css';

export function Contact() {
  const { summary, open } = useCart();
  const chatUrl = buildWhatsAppUrl(business.whatsappNumber, `Hola, ${business.brandName}. Tengo una pregunta.`);
  const home = business.delivery.homeDelivery;
  const pickup = business.delivery.pickup;
  const feeText =
    home.zones.length > 0
      ? 'La tarifa depende de tu barrio y la ves antes de enviar el pedido.'
      : home.defaultFeeCOP !== null
        ? `Tarifa: ${formatCOP(home.defaultFeeCOP)}.`
        : 'La tarifa del domicilio te la confirmamos por WhatsApp.';

  return (
    <section className="section contact" id="contacto" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="eyebrow">Contacto</span>
          <h2 id="contact-title">¿Se te antojó?</h2>
          <p>Arma tu pedido en la página y te llega a WhatsApp con todo escrito. Solo tienes que pulsar enviar.</p>
          <div className="contact-ctas">
            {summary.units > 0 ? (
              <button type="button" className="btn" onClick={open}>
                Ver mi pedido ({summary.units})
              </button>
            ) : (
              <a className="btn" href="#galletas">
                Elegir galletas
              </a>
            )}
            {chatUrl && (
              <a className="btn btn-ghost" href={chatUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Escribir una pregunta
              </a>
            )}
          </div>
        </div>

        <dl className="contact-facts reveal">
          {home.enabled && (
            <div>
              <dt>Domicilio</dt>
              <dd>{feeText}</dd>
            </div>
          )}
          {pickup.enabled && (
            <div>
              <dt>Recoger</dt>
              <dd>{pickup.pointDescription ?? 'En un punto que acordamos contigo por WhatsApp.'}</dd>
            </div>
          )}
          {business.city && (
            <div>
              <dt>Ciudad</dt>
              <dd>{business.city}</dd>
            </div>
          )}
          {business.hours && (
            <div>
              <dt>Horario</dt>
              <dd>{business.hours}</dd>
            </div>
          )}
          {business.paymentMethods.length > 0 && (
            <div>
              <dt>Pagos</dt>
              <dd>{business.paymentMethods.join(' · ')}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
