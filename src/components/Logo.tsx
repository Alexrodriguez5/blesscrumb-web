import { asset } from '../lib/asset';
interface LogoProps {
  variant?: 'claro' | 'oscuro';
  className?: string;
  width?: number;
  /** Texto alternativo. Vacío si un texto cercano ya dice «BlessCrumb». */
  alt?: string;
}

/** Logotipo oficial horizontal (archivo vectorial del manual, sin modificar). */
export function Logo({ variant = 'claro', className, width = 168, alt = 'BlessCrumb' }: LogoProps) {
  const ratio = variant === 'claro' ? 1002.76 / 2769.67 : 1034.78 / 2785.67;
  return (
    <img
      src={asset(`brand/logo-horizontal-${variant}.svg`)}
      width={width}
      height={Math.round(width * ratio)}
      alt={alt}
      className={className}
      decoding="async"
    />
  );
}

/** Blessy, el personaje (isotipo oficial). Decorativo por defecto. */
export function Blessy({ variant = 'claro', size = 64, className, alt = '' }: { variant?: 'claro' | 'oscuro' | 'reducido'; size?: number; className?: string; alt?: string }) {
  const ratios = { claro: 1022.76 / 1181, oscuro: 1054.78 / 1213.03, reducido: 942.76 / 1101 };
  return (
    <img
      src={asset(`brand/blessy-${variant}.svg`)}
      width={size}
      height={Math.round(size * ratios[variant])}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
