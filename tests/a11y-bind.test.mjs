// Teste pentru a11y-bind: range-urile au nume accesibil + aria-valuetext, butoanele de undă au aria-pressed.
// Rulare: PW_ROOT=/opt/node-tools/ CHROMIUM_PATH=... node tests/a11y-bind.test.mjs
import {createRequire} from 'module';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
t('scriptul a11y-bind există', html.includes('a11y-bind (improve-2026-12)'));
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({serviceWorkers: 'block'});
await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
const p = await ctx.newPage();
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.goto('file://' + path.join(ROOT, 'index.html')); await p.waitForTimeout(800);
const r = await p.evaluate(() => {
  const rs = [...document.querySelectorAll('input[type=range]')];
  const unnamed = rs.filter((x) => !(x.getAttribute('aria-label') || x.getAttribute('aria-labelledby') || (x.id && document.querySelector('label[for="' + x.id + '"]')) || x.closest('label'))).map((x) => x.id);
  const f = document.getElementById('freqA');
  return {n: rs.length, unnamed, lbl: f.getAttribute('aria-labelledby'), vt: f.getAttribute('aria-valuetext'), pressed: [...document.querySelectorAll('#waveA .wave-btn')].map((x) => x.getAttribute('aria-pressed'))};
});
t('există range-uri', r.n > 20, r.n);
t('freqA are nume accesibil', await p.evaluate(() => !!document.getElementById('freqA').getAttribute('aria-label') || !!document.getElementById('freqA').getAttribute('aria-labelledby')));
t('freqA are aria-valuetext', /Hz/.test(r.vt || ''), r.vt);
t('aria-pressed are exact un buton activ în #waveA', r.pressed.filter((x) => x === 'true').length === 1, r.pressed);
await p.evaluate(() => { const g = document.getElementById('gainA'); g.value = 33; g.dispatchEvent(new Event('input', {bubbles: true})); });
await p.waitForTimeout(200);
t('aria-valuetext urmărește valoarea afișată', await p.evaluate(() => document.getElementById('gainA').getAttribute('aria-valuetext') === document.getElementById('lblGainA').textContent.trim()));
await p.evaluate(() => document.querySelector('#waveA .wave-btn[data-w=square]').click()); await p.waitForTimeout(200);
t('aria-pressed urmărește clasa active', await p.evaluate(() => document.querySelector('#waveA .wave-btn[data-w=square]').getAttribute('aria-pressed') === 'true' && document.querySelector('#waveA .wave-btn[data-w=sine]').getAttribute('aria-pressed') === 'false'));
console.log('range-uri încă fără nume:', r.unnamed.length, r.unnamed.slice(0, 8).join(','));
t('fără erori JS', errs.length === 0, errs);
await b.close();
console.log(ok + ' ok, ' + bad + ' eșuate'); process.exit(bad ? 1 : 0);
