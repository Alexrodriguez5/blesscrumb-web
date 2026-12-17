const fmt = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** Formato colombiano: $ 9.500 */
export function formatCOP(value: number): string {
  return `$ ${fmt.format(Math.round(value))}`;
}
