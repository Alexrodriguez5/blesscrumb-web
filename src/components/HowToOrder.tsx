import { WhatsAppIcon } from './Icons';
import './HowToOrder.css';

const STEPS = [
  { n: '1', title: 'Elige tus galletas', text: 'Escoge sabores y cantidades.' },
  { n: '2', title: 'Revisa tu pedido', text: 'Ajusta, quita o suma antes de seguir.' },
  { n: '3', title: 'Envíalo por WhatsApp', text: 'Llega listo para que lo confirmemos contigo.' },
];

export function HowToOrder() {
  return (
    <section className="how" aria-labelledby="how-title">
      <div className="container how-inner">
        <h2 id="how-title" className="how-title reveal">
          Pedir es así <span>de fácil</span>
        </h2>
        <ol className="how-steps">
          {STEPS.map((s, i) => (
            <li key={s.n} className="reveal" style={{ '--d': `${i * 110}ms` } as React.CSSProperties}>
              <span className="how-n" aria-hidden="true">
                {i === 2 ? <WhatsAppIcon size={20} /> : s.n}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
