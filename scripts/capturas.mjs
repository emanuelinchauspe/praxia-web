// Capturas reales de Praxia para el sitio, sacadas de las clínicas de demo de
// staging (Odonto Demo y Kine Demo) con el usuario de prueba de cada una.
//
// Requisitos:
//   - La app corriendo en local contra staging (en praxia-app: npm run dev).
//   - Credenciales en praxia-app/.env.qa.local (QA_EMAIL/QA_PASSWORD para
//     Odonto Demo, QA_KINE_EMAIL/QA_KINE_PASSWORD para Kine Demo).
//
// Uso:
//   node scripts/capturas.mjs                 # todas
//   node scripts/capturas.mjs caja agenda     # solo esas
// Variables: APP (default http://localhost:5173), QA_ENV (ruta al .env.qa.local).
//
// El reloj del navegador se fija en un día con datos de las demos, y antes de
// cada captura se reemplazan los nombres de staging por los de ejemplo del sitio.
// Se guardan en WebP (requiere cwebp: brew install webp).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';

const APP = process.env.APP ?? 'http://localhost:5173';
const QA_ENV = process.env.QA_ENV ?? path.resolve('../dental-clinic-app/.env.qa.local');
const FECHA = '2026-11-04T11:30:00-03:00';
const SALIDA = 'public/assets/img/pantallas';

const env = Object.fromEntries(
  fs
    .readFileSync(QA_ENV, 'utf8')
    .split('\n')
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);

const clinicas = {
  odonto: {
    email: env.QA_EMAIL,
    password: env.QA_PASSWORD,
    nombres: { 'Odonto Demo (staging)': 'Clínica del Parque', 'QA Odonto': 'Dra. Laura Méndez' },
  },
  kine: {
    email: env.QA_KINE_EMAIL,
    password: env.QA_KINE_PASSWORD,
    nombres: { 'Kine Demo (staging)': 'Centro Kine Sur', 'QA Kine': 'Lic. Paula Romero' },
  },
};

// zona: 'ventana' = la app entera (con el menú); 'main' = el contenido;
// 'dialog' = el modal abierto. pasos: textos a tocar en orden (~ = empieza con).
const tomas = [
  { id: 'agenda-dia', clinica: 'odonto', ruta: '/agenda', pasos: ['Día'], zona: 'main', ancho: 1100 },
  { id: 'historia', clinica: 'odonto', ruta: '/pacientes/2cfa9eed-fafa-4a39-b528-a03a5b01381b', pasos: ['Historia clínica'], zona: 'main', alto: 1500 },
  { id: 'presupuesto', clinica: 'odonto', ruta: '/pacientes/2cfa9eed-fafa-4a39-b528-a03a5b01381b', pasos: ['Presupuesto'], zona: 'main', alto: 1400 },
  { id: 'odontograma', clinica: 'odonto', ruta: '/pacientes/2cfa9eed-fafa-4a39-b528-a03a5b01381b', pasos: ['Odontograma'], zona: 'main', alto: 1300 },
  { id: 'periodontograma', clinica: 'odonto', ruta: '/pacientes/4f845105-f34c-4dc3-8354-d24ea5b96c22', pasos: ['Periodontograma'], zona: 'main', alto: 1300 },
  { id: 'laboratorio', clinica: 'odonto', ruta: '/laboratorio', zona: 'main' },
  { id: 'caja', clinica: 'odonto', ruta: '/caja', zona: 'main', ancho: 1280 },
  { id: 'cuotas', clinica: 'odonto', ruta: '/caja', pasos: ['~Cuotas', 'Todas'], zona: 'main' },
  { id: 'liquidaciones', clinica: 'odonto', ruta: '/caja', pasos: ['Liquidaciones', 'Detalle'], zona: 'main', alto: 1100, ancho: 1280 },
  { id: 'permisos', clinica: 'odonto', ruta: '/configuracion', pasos: ['Equipo'], zona: 'main', alto: 1300, ancho: 1280 },
  { id: 'auditoria', clinica: 'odonto', ruta: '/configuracion', pasos: ['Auditoría'], zona: 'main', ancho: 1280 },
  { id: 'kine-agenda', clinica: 'kine', ruta: '/agenda', zona: 'ventana' },
  { id: 'kine-fkt', clinica: 'kine', ruta: '/pacientes/098acaf0-d672-45a3-b71f-a3929d2f1c90', pasos: ['~FKT'], zona: 'main', alto: 1100 },
  { id: 'kine-rutina', clinica: 'kine', ruta: '/pacientes/9cbf514d-2654-46c5-9a1b-3c01f10b246e', pasos: ['~Entrenamiento'], zona: 'main' },
  { id: 'kine-caja', clinica: 'kine', ruta: '/caja', zona: 'main', ancho: 1280 },
];

const MANIFIESTO = 'src/data/capturas.json';
const pedidas = process.argv.slice(2);
const aSacar = pedidas.length ? tomas.filter((t) => pedidas.includes(t.id)) : tomas;
fs.mkdirSync(SALIDA, { recursive: true });
fs.mkdirSync(path.dirname(MANIFIESTO), { recursive: true });
// Medidas de cada captura, para que el sitio reserve el lugar (width/height).
const medidas = fs.existsSync(MANIFIESTO) ? JSON.parse(fs.readFileSync(MANIFIESTO, 'utf8')) : {};

const browser = await chromium.launch({ channel: 'chrome' });
const sesiones = {};

async function pagina(clave) {
  if (sesiones[clave]) return sesiones[clave];
  const c = clinicas[clave];
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1.5,
    reducedMotion: 'reduce',
    locale: 'es-AR',
    timezoneId: 'America/Argentina/Buenos_Aires',
  });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date(FECHA));
  await page.goto(`${APP}/login`);
  await page.fill('input[type=email]', c.email);
  await page.fill('input[type=password]', c.password);
  await page.keyboard.press('Enter');
  await page.waitForURL((u) => !u.pathname.includes('/login'), { timeout: 30000 });
  sesiones[clave] = page;
  return page;
}

async function tocar(page, texto) {
  const loc = texto.startsWith('~')
    ? page.getByText(new RegExp(`^\\s*${texto.slice(1)}`)).filter({ visible: true }).first()
    : page.getByText(texto, { exact: true }).filter({ visible: true }).first();
  await loc.click();
  await page.waitForTimeout(1500);
}

for (const t of aSacar) {
  const page = await pagina(t.clinica);
  await page.goto(APP + t.ruta);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(2000);
  for (const p of t.pasos ?? []) await tocar(page, p);
  await page.setViewportSize({ width: t.zona === 'ventana' ? 1280 : (t.ancho ?? 900), height: t.alto ?? 860 });
  await page.waitForTimeout(600);
  // Nombres de staging por los del sitio; teléfonos, DNI y afiliados de los
  // pacientes de demo, enmascarados (son inventados, pero podrían existir).
  await page.evaluate((nombres) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      let v = n.nodeValue;
      for (const [de, a] of Object.entries(nombres)) v = v.replaceAll(de, a);
      v = v.replace(/\b\d{2,4} ?\d{3,4}-\d{4}\b/g, '11 5555-0000');
      v = v.replace(/\b\d{7,}\b/g, (m) => '0'.repeat(m.length));
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }, clinicas[t.clinica].nombres);
  const archivo = `${SALIDA}/${t.id}.webp`;
  const png = path.join(os.tmpdir(), `praxia-${t.id}.png`);
  if (t.zona === 'main') await page.locator('main').first().evaluate((m) => m.scrollTo(0, 0));
  const opciones = { path: png, type: 'png' };
  const dpr = 1.5;
  if (t.zona === 'ventana') {
    await page.screenshot(opciones);
    const v = page.viewportSize();
    medidas[t.id] = { w: Math.round(v.width * dpr), h: Math.round(v.height * dpr) };
  } else {
    const loc = page.locator(t.zona === 'dialog' ? '[role=dialog]' : 'main').first();
    await loc.screenshot(opciones);
    const b = await loc.boundingBox();
    medidas[t.id] = { w: Math.round(b.width * dpr), h: Math.round(b.height * dpr) };
  }
  execFileSync('cwebp', ['-quiet', '-q', '82', png, '-o', archivo]);
  fs.unlinkSync(png);
  console.log(archivo);
  if (t.zona === 'dialog') await page.keyboard.press('Escape');
}

await browser.close();
fs.writeFileSync(MANIFIESTO, JSON.stringify(medidas, null, 2) + '\n');
