import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Visor 360° a partir de una secuencia de fotos reales.
 * Se activa solo cuando hay cuadros suficientes: arrastra para girar
 * o usa las flechas del teclado. Gira solo mientras nadie lo toca.
 */
export function SpinViewer({ frames, alt }: { frames: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const idle = useRef(true);

  useEffect(() => {
    frames.forEach((f) => {
      const img = new Image();
      img.src = f;
    });
  }, [frames]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => {
      if (idle.current) setI((v) => (v + 1) % frames.length);
    }, 90);
    return () => clearInterval(t);
  }, [frames.length]);

  const step = (d: number) => setI((v) => (v + d + frames.length) % frames.length);

  return (
    <div
      className="spin-viewer"
      role="slider"
      tabIndex={0}
      aria-label={`${alt}. Gira la galleta con las flechas`}
      aria-valuemin={1}
      aria-valuemax={frames.length}
      aria-valuenow={i + 1}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onPointerDown={(e) => {
        idle.current = false;
        drag.current = { x: e.clientX, start: i };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const d = Math.round((e.clientX - drag.current.x) / 12);
        setI(((drag.current.start + d) % frames.length + frames.length) % frames.length);
      }}
      onPointerUp={() => {
        drag.current = null;
        setTimeout(() => (idle.current = true), 2500);
      }}
    >
      <img className="cookie-img" src={frames[i]} alt="" draggable={false} width={720} height={720} />
    </div>
  );
}
