import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { rutasPublicas } from './src/data/seo';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'jv-preview-html',
      // Vite trata las rutas sin extensión como SPA. En preview ya existe HTML por página.
      configurePreviewServer(server) {
        const errorPage = readFileSync(
          path.resolve(server.config.root, server.config.build.outDir, '404.html'),
        );
        server.middlewares.use((req, res, next) => {
          const [ruta, query] = (req.url ?? '/').split('?');
          const slug = ruta.replace(/\/+$/, '') || '/';
          if (slug !== '/' && rutasPublicas.includes(slug)) {
            req.url = slug + '/index.html' + (query ? '?' + query : '');
          } else if (
            slug !== '/' &&
            !path.extname(slug) &&
            req.headers.accept?.includes('text/html')
          ) {
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(errorPage);
            return;
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@data': path.resolve(__dirname, './src/data'),
      '@pages': path.resolve(__dirname, './src/pages'),
    },
  },
});
