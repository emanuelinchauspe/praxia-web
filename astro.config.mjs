// Sitio estático: `npm run build` deja todo en dist/, que el deploy sube por FTP.
// format 'file' mantiene las URLs de siempre (demo.html, gracias.html…) y
// compressHTML en false deja el HTML igual al de antes de Astro.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://praxiagestion.com.ar',
  build: { format: 'file' },
  compressHTML: false,
});
