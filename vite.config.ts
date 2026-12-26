import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function parishBulletinRoutesPlugin(): Plugin {
  return {
    name: 'parish-bulletin-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf-8');
      const title = 'Sembrando · Boletín Parroquial San Pedro Apóstol, Allende, N.L.';
      const description =
        'Boletín parroquial semanal de la Parroquia San Pedro Apóstol (Allende, N.L.): carta de tus sacerdotes, oración del mes, horarios oficiales de Misas en templo y capillas, avisos y noticias de la Arquidiócesis de Monterrey.';
      const ogImage = 'https://liturgiapro.com/arte/templo_san_pedro_allende.jpg';

      const makeRouteHtml = (canonicalUrl: string) => {
        const ogTags = [
          `    <link rel="canonical" href="${canonicalUrl}" />`,
          `    <meta property="og:type" content="website" />`,
          `    <meta property="og:site_name" content="Sembrando · Parroquia San Pedro Apóstol" />`,
          `    <meta property="og:title" content="${title}" />`,
          `    <meta property="og:description" content="${description}" />`,
          `    <meta property="og:url" content="${canonicalUrl}" />`,
          `    <meta property="og:image" content="${ogImage}" />`,
          `    <meta property="og:image:alt" content="Parroquia San Pedro Apóstol, Allende, Nuevo León" />`,
          `    <meta name="twitter:card" content="summary_large_image" />`,
          `    <meta name="twitter:title" content="${title}" />`,
          `    <meta name="twitter:description" content="${description}" />`,
          `    <meta name="twitter:image" content="${ogImage}" />`,
        ].join('\n');

        return baseHtml
          .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${description}" />\n${ogTags}`,
          );
      };

      const routes = [
        {dir: 'sembrando', url: 'https://liturgiapro.com/sembrando/'},
        {dir: 'allende', url: 'https://liturgiapro.com/allende/'},
      ];

      for (const route of routes) {
        const targetDir = path.join(distDir, route.dir);
        fs.mkdirSync(targetDir, {recursive: true});
        fs.writeFileSync(path.join(targetDir, 'index.html'), makeRouteHtml(route.url), 'utf-8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), parishBulletinRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
