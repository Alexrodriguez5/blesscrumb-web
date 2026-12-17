import { useEffect, useRef } from 'react';
import { hasFinePointer, isLowPowerDevice, prefersReducedMotion } from '../lib/motion';
import { Blessy } from './Logo';
import { SpinViewer } from './SpinViewer';
import './HeroCookie.css';

interface HeroCookieProps {
  /** Foto principal recortada (ruta base sin tamaño). */
  main: { base: string; alt: string };
  /** Galletas secundarias que dan profundidad. */
  satellites: { base: string }[];
  /**
   * Secuencia de fotos reales alrededor de la galleta (≥ 12 cuadros).
   * Si existe, se habilita el giro 360°. Si no, se usa inclinación y
   * profundidad sin inventar la parte trasera de la galleta.
   */
  spinFrames?: string[];
}

export function HeroCookie({ main, satellites, spinFrames }: HeroCookieProps) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || prefersReducedMotion() || !hasFinePointer() || isLowPowerDevice()) return;
    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.09;
      cur.y += (target.y - cur.y) * 0.09;
      el.style.setProperty('--px', cur.x.toFixed(4));
      el.style.setProperty('--py', cur.y.toFixed(4));
      if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    // Se escucha en todo el hero para que la galleta «mire» al cursor.
    const host = el.closest('.hero') ?? el;
    host.addEventListener('pointermove', onMove as EventListener);
    host.addEventListener('pointerleave', onLeave);
    el.classList.add('is-interactive');
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove as EventListener);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const hasSpin = !!spinFrames && spinFrames.length >= 12;

  return (
    <div className="hero-stage" ref={stage}>
      <div className="stage-plate" aria-hidden="true" />
      <svg className="stage-halo" viewBox="0 0 400 120" aria-hidden="true">
        <ellipse cx="200" cy="60" rx="180" ry="44" pathLength={1} />
      </svg>

      {satellites[0] && (
        <img className="stage-sat sat-a" src={`${satellites[0].base}-400.webp`} width={400} height={400} alt="" aria-hidden="true" decoding="async" />
      )}

      <div className="stage-cookie">
        <div className="cookie-tilt">
          <div className="cookie-float">
            {hasSpin ? (
              <SpinViewer frames={spinFrames!} alt={main.alt} />
            ) : (
              <img
                className="cookie-img"
                src={`${main.base}-720.webp`}
                srcSet={`${main.base}-400.webp 400w, ${main.base}-720.webp 720w`}
                sizes="(max-width: 700px) 72vw, 520px"
                width={720}
                height={720}
                alt={main.alt}
                fetchPriority="high"
                decoding="async"
              />
            )}
            <span className="cookie-light" aria-hidden="true" />
          </div>
        </div>
        <span className="cookie-shadow" aria-hidden="true" />
      </div>

      {satellites[1] && (
        <img className="stage-sat sat-b" src={`${satellites[1].base}-400.webp`} width={400} height={400} alt="" aria-hidden="true" decoding="async" />
      )}

      <span className="crumb c1" aria-hidden="true" />
      <span className="crumb c2" aria-hidden="true" />
      <span className="crumb c3" aria-hidden="true" />
      <span className="crumb c4" aria-hidden="true" />

      <div className="stage-blessy">
        <Blessy size={118} variant="claro" />
      </div>
    </div>
  );
}
