import { asset } from '../lib/asset';
import { business } from '../config/business';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './Icons';
import { Blessy, Logo } from './Logo';
import './Footer.css';

export function Footer({ base = '' }: { base?: string }) {
  const chatUrl = buildWhatsAppUrl(business.whatsappNumber, `Hola, ${business.brandName}.`);
  const socials = [
    { name: 'Instagram', url: business.socials.instagram },
    { name: 'TikTok', url: business.socials.tiktok },
    { name: 'Facebook', url: business.socials.facebook },
  ].filter((s): s is { name: string; url: string } => !!s.url);
  const { legal, contact } = business;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer on-dark">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo variant="oscuro" width={200} />
          <p className="footer-tagline">Una miga bendita.</p>
          {chatUrl && (
            <a className="btn btn-gold" href={chatUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp
            </a>
          )}
        </div>

        <nav className="footer-col" aria-label="Tienda">
          <h2>Tienda</h2>
          <ul>
            <li><a href={`${base}#galletas`}>Oreo &amp; Arequipe</a></li>
            <li><a href={`${base}#galletas`}>Dark Chocolate &amp; Arequipe</a></li>
            <li><a href={`${base}#galletas`}>White Chocolate &amp; Arequipe</a></li>
            <li><a href={`${base}#galletas`}>Avena</a></li>
            <li><a href={`${base}#secreto`}>El secreto está en el centro</a></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2>Contacto</h2>
          <ul>
            {chatUrl && (
              <li>
                <a href={chatUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </li>
            )}
            {contact.phoneDisplay && <li>{contact.phoneDisplay}</li>}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {business.city && <li>{business.city}</li>}
            {business.hours && <li>{business.hours}</li>}
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
              </li>
            ))}
            {!chatUrl && !contact.email && !contact.phoneDisplay && socials.length === 0 && <li className="muted">Muy pronto, nuestros canales.</li>}
          </ul>
        </div>

        <nav className="footer-col" aria-label="Legal">
          <h2>Legal</h2>
          <ul>
            <li><a href={asset('legal/terminos/')}>Términos y condiciones</a></li>
            <li><a href={asset('legal/privacidad/')}>Tratamiento de datos</a></li>
            <li><a href={asset('legal/envios/')}>Envíos, cambios y retracto</a></li>
            <li><a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">Superintendencia de Industria y Comercio</a></li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {legal.legalName ?? business.brandName}
          {legal.taxId && <> · NIT {legal.taxId}</>}
          {legal.address && <> · {legal.address}</>}
        </p>
        <p className="footer-blessy">
          <Blessy variant="oscuro" size={40} />
          <span>Hecho con migas y cariño.</span>
        </p>
      </div>
    </footer>
  );
}
