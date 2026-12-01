// Imagen para compartir (Open Graph, 1200×630): la portada del Inicio.
// Uso: npm run build, servir dist/ (por ejemplo en :8765) y
//   node scripts/og.mjs http://127.0.0.1:8765
// Deja public/assets/img/og.png. Usa el Chrome instalado en la máquina.
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:8765';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await page.goto(`${base}/index.html`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/assets/img/og.png' });
await browser.close();
console.log('public/assets/img/og.png');
