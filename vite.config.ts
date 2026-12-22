import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ORIGIN = 'https://icelandrefrigeration.in';

const SUBPAGE_META = [
  {
    route: 'about-us',
    title: 'About Iceland Refrigeration | Delhi',
    description:
      'Learn about Iceland Refrigeration, an independent refrigerator repair and maintenance provider in Delhi. Call 7042954877.',
  },
  {
    route: 'refrigerator-repair-services',
    title: 'Refrigerator Repairs in Delhi | Iceland Refrigeration',
    description:
      'Independent refrigerator repair in Delhi for cooling problems, compressor issues, gas filling, electrical faults, and maintenance. Call 7042954877.',
  },
  {
    route: 'refrigerator-brands-types',
    title: 'Refrigerator Types & Models We Repair in Delhi | Iceland Refrigeration',
    description:
      'Independent repair support in Delhi for all major brands, residential refrigerators, and commercial cooling units. Call 7042954877.',
  },
  {
    route: 'contact-us',
    title: 'Contact Iceland Refrigeration in Delhi | 7042954877',
    description:
      'Contact Iceland Refrigeration for independent refrigerator repair and maintenance in Delhi. Call 7042954877 to discuss your refrigerator problem.',
  },
];

function escapeHtmlAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates real static index.html files for each of the 4 inner routes
      // with route-specific SEO, Open Graph, Twitter Card, and canonical tags
      // so shared links work on every host with zero 404 errors and accurate previews.
      {
        name: 'generate-route-html-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const rootHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(rootHtmlPath)) {
            return;
          }
          const template = fs.readFileSync(rootHtmlPath, 'utf-8');

          for (const page of SUBPAGE_META) {
            const url = `${SITE_ORIGIN}/${page.route}/`;
            const safeTitle = escapeHtmlAttr(page.title);
            const safeDesc = escapeHtmlAttr(page.description);
            const pageLabel =
              page.route === 'about-us'
                ? 'About Us'
                : page.route === 'refrigerator-repair-services'
                  ? 'Repairs'
                  : page.route === 'refrigerator-brands-types'
                    ? 'Models & Types'
                    : 'Contact Us';

            const subpageBreadcrumb = JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${SITE_ORIGIN}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: pageLabel,
                  item: url,
                },
              ],
            });

            const html = template
              .replace(/<title>[\s\S]*?<\/title>/i, `<title>${page.title}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="description" content="${safeDesc}" />`,
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:title" content="${safeTitle}" />`,
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:description" content="${safeDesc}" />`,
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:url" content="${url}" />`,
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="twitter:title" content="${safeTitle}" />`,
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="twitter:description" content="${safeDesc}" />`,
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
                `<link rel="canonical" href="${url}" />`,
              )
              .replace(
                '</head>',
                `  <script type="application/ld+json" id="static-breadcrumb-schema">${subpageBreadcrumb}</script>\n  </head>`,
              );

            const pageDir = path.join(distDir, page.route);
            fs.mkdirSync(pageDir, {recursive: true});
            fs.writeFileSync(path.join(pageDir, 'index.html'), html, 'utf-8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
