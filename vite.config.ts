/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const LEGAL_PAGES = ['terminos', 'privacidad', 'envios'];

/** Genera robots.txt y sitemap.xml con el dominio configurado en VITE_SITE_URL. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'blesscrumb-seo-files',
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '');
      const robots = ['User-agent: *', 'Allow: /'];
      if (base) robots.push('', `Sitemap: ${base}/sitemap.xml`);
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
      if (!base) return;
      const today = new Date().toISOString().slice(0, 10);
      const urls = ['/', ...LEGAL_PAGES.map((p) => `/legal/${p}/`)]
        .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

/** Inserta la URL canónica y las URLs absolutas de Open Graph cuando hay dominio. */
function canonical(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/$/, '');
  return {
    name: 'blesscrumb-canonical',
    transformIndexHtml(html, ctx) {
      if (!base) return html.replace(/\s*<!--CANONICAL-->/, '');
      const path = ctx.path.replace(/index\.html$/, '');
      return html
        .replace('<!--CANONICAL-->', `<link rel="canonical" href="${base}${path}" />\n    <meta property="og:url" content="${base}${path}" />`)
        .replace(/content="\/og-blesscrumb\.jpg"/g, `content="${base}/og-blesscrumb.jpg"`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = env.VITE_SITE_URL ?? '';
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), seoFiles(siteUrl), canonical(siteUrl)],
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      rollupOptions: {
        input: {
          main: resolve(import.meta.dirname, 'index.html'),
          ...Object.fromEntries(LEGAL_PAGES.map((p) => [`legal-${p}`, resolve(import.meta.dirname, `legal/${p}/index.html`)])),
        },
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./tests/setup.ts'],
      css: false,
      env: { VITE_WHATSAPP_NUMBER: '573001234567', VITE_DEMO_MODE: 'false' },
    },
  };
});
