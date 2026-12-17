import { catalog } from '../catalog';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { HeroCookie } from './HeroCookie';
import './Hero.css';

export function Hero() {
  const oreo = catalog.find((p) => p.id === 'oreo-arequipe');
  const dark = catalog.find((p) => p.id === 'dark-chocolate-arequipe');
  const white = catalog.find((p) => p.id === 'white-chocolate-arequipe');
  const main = oreo?.images[0];

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-anim" style={{ '--i': 0 } as React.CSSProperties}>
            Galletas artesanales · Arequipe y avena
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-anim" style={{ '--i': 1 } as React.CSSProperties}>Una miga</span>{' '}
            <span className="hero-anim accent" style={{ '--i': 2 } as React.CSSProperties}>bendita.</span>
          </h1>
          <p className="hero-sub hero-anim" style={{ '--i': 3 } as React.CSSProperties}>
            Galletas artesanales, rellenas de arequipe o de avena, hechas para convertir cualquier momento en algo especial.
          </p>
          <div className="hero-ctas hero-anim" style={{ '--i': 4 } as React.CSSProperties}>
            <a href="#galletas" className="btn">
              Quiero mis galletas <ArrowIcon className="arrow" />
            </a>
            <a href="#secreto" className="btn btn-ghost">
              Descubrir sabores
            </a>
          </div>
          <ul className="hero-facts hero-anim" style={{ '--i': 5 } as React.CSSProperties} aria-label="Lo que debes saber">
            <li>
              <strong>4</strong> sabores
            </li>
            <li>
              <strong>Arequipe</strong> en el centro
            </li>
            <li>
              <WhatsAppIcon size={18} /> Pides por WhatsApp
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          {main && (
            <HeroCookie
              main={main}
              satellites={[dark?.images[0], white?.images[0]].filter((x): x is NonNullable<typeof x> => !!x)}
              spinFrames={oreo?.spinFrames}
            />
          )}
          <p className="hero-promise" aria-hidden="true">
            Bendecidas, hechas hoy.
          </p>
        </div>
      </div>
    </section>
  );
}
