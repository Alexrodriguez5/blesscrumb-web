import { asset } from '../lib/asset';
import { env } from '../config/env';
import './FillingSection.css';

/**
 * «El secreto está en el centro».
 * Solo usa fotos reales. Las fotos disponibles muestran la superficie
 * de las galletas, no el corte: por eso el relleno se cuenta con texto y
 * la zona de la foto del corte queda preparada (`cutPhoto`).
 */
const cutPhoto: { src: string; alt: string } | null = null;

const DETAILS = [
  { img: asset('images/editorial/detalle-oreo'), title: 'Oreo & Arequipe', text: 'Trozos de Oreo en la masa y encima.', alt: 'Primer plano de media galleta Oreo sobre la masa dorada' },
  { img: asset('images/editorial/detalle-chocolate-negro'), title: 'Dark Chocolate & Arequipe', text: 'Trozos de chocolate negro.', alt: 'Primer plano de trozos de chocolate negro sobre la galleta' },
  { img: asset('images/editorial/detalle-chocolate-blanco'), title: 'White Chocolate & Arequipe', text: 'Trozos de chocolate blanco.', alt: 'Primer plano de trozos de chocolate blanco sobre la galleta' },
];

export function FillingSection() {
  return (
    <section className="section on-dark filling" id="secreto" aria-labelledby="filling-title">
      <div className="container filling-grid">
        <div className="filling-copy reveal">
          <span className="eyebrow">Lo que no se ve</span>
          <h2 id="filling-title">
            El secreto está <em>en el centro.</em>
          </h2>
          <p className="filling-lead">
            Por fuera cambian: Oreo, chocolate negro o chocolate blanco. Por dentro, las tres guardan lo mismo:{' '}
            <strong>arequipe</strong>.
          </p>
          <ul className="filling-legend" aria-label="Cómo está hecha cada galleta">
            <li>
              <span className="dot dot-out" aria-hidden="true" /> Por fuera: galleta dorada con su ingrediente
            </li>
            <li>
              <span className="dot dot-in" aria-hidden="true" /> Por dentro: relleno de arequipe
            </li>
          </ul>
          {cutPhoto ? (
            <img className="filling-cut" src={cutPhoto.src} alt={cutPhoto.alt} loading="lazy" />
          ) : (
            env.isDev && <p className="dev-pending">Zona preparada para la foto real del corte con el arequipe (solo visible en desarrollo).</p>
          )}
        </div>

        <ul className="filling-details">
          {DETAILS.map((d, i) => (
            <li key={d.img} className="reveal" style={{ '--d': `${i * 140}ms` } as React.CSSProperties}>
              <figure>
                <div className="fd-img">
                  <img
                    src={`${d.img}-480.webp`}
                    srcSet={`${d.img}-480.webp 480w, ${d.img}-900.webp 900w`}
                    sizes="(max-width: 860px) 42vw, 260px"
                    width={480}
                    height={480}
                    alt={d.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                  <span className="fd-fill">+ relleno de arequipe</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
