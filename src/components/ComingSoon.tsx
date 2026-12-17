import { upcomingCategories } from '../catalog';
import './ComingSoon.css';

/** Expectativa de nuevas categorías. No son productos comprables. */
export function ComingSoon() {
  if (upcomingCategories.length === 0) return null;
  return (
    <section className="soon" aria-labelledby="soon-title">
      <div className="container soon-inner reveal">
        <div>
          <h2 id="soon-title">Pronto en el horno</h2>
          <p>Hoy horneamos galletas. Lo que viene, lo contaremos primero aquí.</p>
        </div>
        <ul className="soon-list">
          {upcomingCategories.map((c) => (
            <li key={c.id}>
              <img src={c.icon} width={40} height={40} alt="" aria-hidden="true" loading="lazy" />
              <span>{c.name}</span>
              <small>Próximamente</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
