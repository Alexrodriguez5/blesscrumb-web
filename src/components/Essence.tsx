import { asset } from '../lib/asset';
import { Blessy } from './Logo';
import './Essence.css';

export function Essence() {
  return (
    <section className="section essence" id="esencia" aria-labelledby="essence-title">
      <div className="container essence-grid">
        <figure className="essence-photo reveal">
          <img
            src={asset('images/editorial/caja-9-galletas-896.webp')}
            srcSet={`${asset('images/editorial/caja-9-galletas-480.webp')} 480w, ${asset('images/editorial/caja-9-galletas-896.webp')} 896w`}
            sizes="(max-width: 860px) 88vw, 460px"
            width={896}
            height={1195}
            alt="Caja abierta con nueve galletas BlessCrumb: tres Oreo & Arequipe, tres Dark Chocolate & Arequipe y tres White Chocolate & Arequipe"
            loading="lazy"
            decoding="async"
          />
          <img className="essence-seal" src={asset('brand/sello-claro.svg')} width={140} height={140} alt="" aria-hidden="true" loading="lazy" />
        </figure>

        <div className="essence-copy">
          <span className="eyebrow reveal">Nuestra esencia</span>
          <h2 id="essence-title" className="reveal">
            Las pequeñas cosas también son bendiciones.
          </h2>
          <p className="essence-lead reveal">
            Una galleta es una pequeña bendición: se hornea con cariño y se comparte con quien quieres.
          </p>
          <div className="essence-pillars">
            <div className="pillar reveal" style={{ '--d': '0ms' } as React.CSSProperties}>
              <h3>Lo bueno se comparte</h3>
              <p>Pide una para ti o una caja para alguien que lo merece.</p>
            </div>
            <div className="pillar reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
              <h3>Blessy encontró la miga</h3>
              <p>Los pájaros siempre encuentran las migas. Blessy encontró la más rica y la cuida con su aureola dorada.</p>
            </div>
          </div>
          <p className="essence-sign reveal">
            <Blessy size={58} />
            <span>La felicidad viene en migas.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
