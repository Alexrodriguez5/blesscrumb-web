// Inserta el HTML pre-renderizado en las páginas compiladas (dist/).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const ssr = resolve(root, 'dist-ssr');
const mod = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);

async function inject(file, html, marker) {
  const path = resolve(dist, file);
  const src = await readFile(path, 'utf8');
  if (!src.includes(marker)) throw new Error(`No encontré ${marker} en ${file}`);
  await writeFile(path, src.replace(marker, marker.replace('></div>', `>${html}</div>`)));
  console.log(`pre-renderizado: ${file} (${(html.length / 1024).toFixed(1)} KB)`);
}

await inject('index.html', mod.renderHome(), '<div id="root"></div>');
for (const p of ['terminos', 'privacidad', 'envios']) {
  await inject(`legal/${p}/index.html`, mod.renderLegal(p), `<div id="root" data-page="${p}"></div>`);
}
await rm(ssr, { recursive: true, force: true });
