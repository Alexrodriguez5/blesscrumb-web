export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
}

/** Equipos con poca memoria o pocos núcleos reciben menos efectos. */
export function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) || (navigator.hardwareConcurrency ?? 8) <= 2;
}

/** Vuela una copia de la imagen del producto hasta el botón del carrito. */
export function flyToCart(source: HTMLElement | null) {
  if (!source || prefersReducedMotion()) return;
  const target = document.querySelector<HTMLElement>('[data-cart-target]:not([hidden])');
  const visibleTarget = target && target.getBoundingClientRect().width > 0 ? target : document.querySelector<HTMLElement>('[data-cart-target-mobile]');
  if (!visibleTarget) return;
  const from = source.getBoundingClientRect();
  const to = visibleTarget.getBoundingClientRect();
  if (from.width === 0 || to.width === 0) return;
  const clone = source.cloneNode(true) as HTMLElement;
  const size = Math.min(from.width, 160);
  Object.assign(clone.style, {
    position: 'fixed',
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    margin: '0',
    zIndex: '90',
    pointerEvents: 'none',
    borderRadius: '50%',
  });
  clone.setAttribute('aria-hidden', 'true');
  document.body.appendChild(clone);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const anim = clone.animate(
    [
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 60}px) scale(.55) rotate(140deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(260deg)`, opacity: 0.2 },
    ],
    { duration: 760, easing: 'cubic-bezier(.55,.05,.35,1)' },
  );
  anim.onfinish = () => clone.remove();
  anim.oncancel = () => clone.remove();
}
