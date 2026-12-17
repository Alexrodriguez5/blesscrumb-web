/**
 * Ruta a un archivo de /public respetando la base de publicación
 * (raíz del dominio por defecto, o relativa con VITE_BASE=./).
 */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
