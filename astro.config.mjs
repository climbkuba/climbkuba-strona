import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, rmSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { SHOW_PRIVACY_POLICY } from './src/content/dokumenty-flagi.mjs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Pliki systemowe Maca (.DS_Store) nie trafiają na serwer: usuwamy je z gotowej strony po każdym budowaniu
const noDsStore = {
  name: 'bez-ds-store',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const walk = (p) => readdirSync(p, { withFileTypes: true }).forEach((e) => {
        const f = join(p, e.name);
        if (e.isDirectory()) walk(f);
        else if (e.name === '.DS_Store') rmSync(f);
      });
      walk(fileURLToPath(dir));
    },
  },
};

// Polityka prywatności: PDF leży w dokumenty-ukryte/ (poza public/), więc bez przełącznika nie trafia na stronę.
// Gdy SHOW_PRIVACY_POLICY = true (src/content/dokumenty-flagi.mjs), plik jest kopiowany do /dokumenty/ i podawany w podglądzie.
const PRIVACY = 'Polityka_prywatnosci_climbkuba.pdf';
const privacyPdf = {
  name: 'polityka-prywatnosci',
  hooks: {
    'astro:server:setup': ({ server }) => {
      if (!SHOW_PRIVACY_POLICY) return;
      server.middlewares.use(`/dokumenty/${PRIVACY}`, (_req, res) => {
        res.setHeader('Content-Type', 'application/pdf');
        res.end(readFileSync(new URL(`./dokumenty-ukryte/${PRIVACY}`, import.meta.url)));
      });
    },
    'astro:build:done': ({ dir }) => {
      if (!SHOW_PRIVACY_POLICY) return;
      const out = join(fileURLToPath(dir), 'dokumenty');
      mkdirSync(out, { recursive: true });
      copyFileSync(fileURLToPath(new URL(`./dokumenty-ukryte/${PRIVACY}`, import.meta.url)), join(out, PRIVACY));
    },
  },
};

export default defineConfig({
  site: 'https://climbkuba.pl',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  // Stary adres /kontakt: przekierowanie do sekcji kontaktu na stronie głównej (żeby stare linki nie dawały błędu 404)
  redirects: { '/kontakt': '/#kontakt' },
  // Mapa strony: /sitemap-index.xml (bez podstrony formularza zgłoszeniowego)
  integrations: [sitemap({ filter: (page) => !page.includes('/trening/zgloszenie/') && !page.includes('/kontakt') }), noDsStore, privacyPdf],
});
