import { chromium } from 'playwright-core';
import fs from 'fs';
const [,, desde, hasta, outd = 'frames'] = process.argv; fs.mkdirSync(outd, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1080, height: 945 } });
const errs = []; pg.on('pageerror', e => errs.push(String(e)));
await pg.goto('file://' + process.cwd() + '/index.html'); await pg.waitForFunction('window.READY === true', null, { timeout: 120000 });
const el = await pg.$('#out'); const t0 = Date.now();
for (let i = +desde; i <= +hasta; i++) { const f = `${outd}/d_${String(i).padStart(5, '0')}.jpg`; if (fs.existsSync(f)) continue;
  await pg.evaluate(t => window.renderAt(t), i / 30); await el.screenshot({ path: f, type: 'jpeg', quality: 92 }); }
if (errs.length) console.log('ERR', errs.slice(0, 3));
console.log('listo', desde, hasta, ((Date.now() - t0) / 1000).toFixed(1) + ' s'); await b.close();
