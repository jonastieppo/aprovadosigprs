/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { config } from './src/data/config';

const escapar = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Preenche %SITE_URL%, %SITE_TITULO% e %SITE_DESCRICAO% do index.html com os dados de src/data/config.ts. */
function metaDoConfig(): Plugin {
  return {
    name: 'meta-do-config',
    transformIndexHtml(html) {
      return html
        .replace(/%SITE_URL%/g, escapar(config.site.url.replace(/\/$/, '')))
        .replace(/%SITE_TITULO%/g, escapar(config.site.titulo))
        .replace(/%SITE_DESCRICAO%/g, escapar(config.site.descricao));
    },
  };
}

export default defineConfig({
  plugins: [react(), metaDoConfig()],
  test: {
    environment: 'node',
  },
});
