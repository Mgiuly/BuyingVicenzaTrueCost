// verifica/cdp.mjs — controlli S3 con Chrome headless via DevTools Protocol (solo axe.min.js come dipendenza).
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
import { calcola } from '../src/calcolo.js';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGINA = 'file://' + path.resolve('buying-in-vicenza-true-cost.html'); const OSPITE = 'file://' + path.resolve('verifica/ospite.html');
const OUT = 'verifica/s3'; const AXE = fs.readFileSync('verifica/axe.min.js', 'utf8');
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9342', '--user-data-dir=' + fs.mkdtempSync('/tmp/cdp-'), '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let ws; for (let i = 0; i < 50; i++) { try { const l = await (await fetch('http://127.0.0.1:9342/json/list')).json(); const p = l.find((x) => x.type === 'page'); if (p) { ws = p.webSocketDebuggerUrl; break; } } catch {} await new Promise((r) => setTimeout(r, 200)); }
const sock = new WebSocket(ws); await new Promise((r) => sock.addEventListener('open', r));
let id = 0; const pend = new Map(); sock.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
const cmd = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); }).then((d) => { if (d.error) throw new Error(method + ': ' + d.error.message); return d.result; });
const ev = async (expr) => { const r = await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
const attesa = (ms) => new Promise((r) => setTimeout(r, ms));
await cmd('Page.enable'); await cmd('Runtime.enable');
const vai = async (url) => { await cmd('Page.navigate', { url }); await attesa(900); await ev('document.fonts.ready.then(()=>1)'); };
const vp = (w, h = 900) => cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
const scatta = async (nome, w) => { const h = await ev('Math.ceil(document.documentElement.scrollHeight)'); await vp(w, h); await attesa(200);
  const { data } = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(`${OUT}/${nome}.png`, Buffer.from(data, 'base64')); await vp(w); };
const CASI = {
  A: { price: 250000, rendita: 800, firstHome: true, seller: 'private' }, B: { price: 250000, rendita: 800, firstHome: false, seller: 'private' },
  C: { price: 80000, rendita: 300, firstHome: true, seller: 'private' }, D: { price: 300000, rendita: 900, firstHome: true, seller: 'vat' },
  E: { price: 400000, rendita: 1000, firstHome: false, seller: 'vat' }, F: { price: 180000, rendita: 500, firstHome: false, seller: 'private' },
  G: { price: 200000, rendita: 777, firstHome: true, seller: 'private' } };
const compila = (o) => `(()=>{const o=${JSON.stringify(o)};for(const [k,v] of [['prezzo',o.price],['rendita',o.rendita]]){const f=document.getElementById(k);f.value=String(v);f.dispatchEvent(new Event('input',{bubbles:true}))}
for(const [n,v] of [['prima',o.firstHome?'si':'no'],['vend',o.seller]]){const r=document.querySelector('input[name='+n+'][value="'+v+'"]');r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}return 1})()`;
const E = (c) => '€' + Math.floor((c + 50) / 100).toLocaleString('en-US');
const AXERUN = `axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>({violazioni:r.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(' | ')),incomplete:r.incomplete.map(v=>v.id+': '+v.nodes.length),superate:r.passes.length}))`;
const R = { casi: {}, axe: {}, larghezze: {} };
await vp(1024); await vai(PAGINA);
R.vuota = await ev(`document.getElementById('res').textContent`);
await ev(AXE + ';1'); R.axe.vuota = await ev(AXERUN);
for (const [k, inp] of Object.entries(CASI)) { await ev(compila(inp)); await attesa(1000);
  const e = calcola(inp);
  const t = await ev(`({tasse:document.getElementById('r-tasse').textContent,totale:document.getElementById('r-totale').textContent,imu:document.getElementById('r-imu').textContent,prima:!!document.getElementById('r-prima'),pv:!!document.getElementById('r-pv'),righe:document.querySelectorAll('table.voci tbody tr').length})`);
  const imuAtteso = inp.firstHome ? '€0 a year as your main home — unless the home is in a luxury cadastral category (A/1, A/8 or A/9)' : E(e.imu.amountCent) + ' a year';
  const ok = t.tasse === 'Taxes and fixed charges: ' + E(e.taxesTotalCent) && t.totale === 'Estimated total to buy: ' + E(e.grandTotal.lowCent) + ' – ' + E(e.grandTotal.highCent) &&
    t.imu === imuAtteso && t.prima === inp.firstHome && t.pv === (inp.seller === 'private') && t.righe === (inp.seller === 'private' ? 7 : 8);
  R.casi[k] = { ok, ...t }; R.axe[k] = await ev(AXERUN); }
R.formati = await ev(`['250,000','250000','250.000','250,000.50','250.000,50','€ 250 000','abc','-5','0'].map(v=>{const f=document.getElementById('prezzo');f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}));const r=document.querySelector('.riepilogo');return v+' → '+(r?r.textContent.match(/purchase price (€[\\d,]+)/)[1]:document.getElementById('e-prezzo').textContent)})`);
const TAGLI = `(()=>{const out=[];const W=document.documentElement.clientWidth;if(document.documentElement.scrollWidth>W+1)out.push('pagina più larga: '+document.documentElement.scrollWidth);
document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.display==='none'||!e.offsetParent||e.closest('.sr-titolo'))return;const r=e.getBoundingClientRect();if(!r.width)return;
if(r.right>W+1)out.push('fuori a destra: '+e.tagName+'.'+e.className);if(e.scrollWidth>e.clientWidth+1&&e.children.length===0&&s.overflowX==='visible'&&e.clientWidth>0)out.push('tagliato: '+e.textContent.slice(0,30))});
document.querySelectorAll('.tbl-wrap').forEach(t=>{if(t.scrollWidth>t.clientWidth+1)out.push('tabella con scorrimento')});document.querySelectorAll('.nw').forEach(n=>{if(n.getClientRects().length>1)out.push('importo spezzato: '+n.textContent)});return out})()`;
for (const w of [375, 768, 1024, 1440]) for (const k of ['A', 'C', 'E']) { await vp(w); await vai(PAGINA); await ev(compila(CASI[k])); await attesa(400); R.larghezze[w + k] = await ev(TAGLI);
  if (k === 'A' || (k === 'E' && w === 375)) await scatta(`pagina-${w}${k === 'E' ? '-E' : ''}`, w);
  if (k === 'A' && (w === 375 || w === 768)) { await ev(AXE + ';1'); R.axe['A' + w] = await ev(AXERUN); } }
await vp(320); await vai(PAGINA); await ev(compila(CASI.C)); await attesa(400); R.larghezze['320C'] = await ev(TAGLI);
await vp(375); await vai(PAGINA); await scatta('vuota-375', 375);
await ev(`(()=>{for(const [k,v] of [['prezzo','abc'],['rendita','0']]){const f=document.getElementById(k);f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}))}return 1})()`); await attesa(200);
R.errori = await ev(`[document.getElementById('e-prezzo').textContent, document.getElementById('e-rendita').textContent, document.getElementById('prezzo').getAttribute('aria-invalid'), document.getElementById('res').textContent]`);
await ev(AXE + ';1'); R.axe.errori = await ev(AXERUN); await scatta('errori-375', 375);
// tastiera
await vp(1024); await vai(PAGINA); await ev(compila(CASI.A)); await ev(`document.activeElement.blur();window.scrollTo(0,0);1`);
const tasto = async (key, code, k) => { await cmd('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: k }); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: k }); };
R.tab = []; for (let i = 0; i < 7; i++) { await tasto('Tab', 'Tab', 9);
  R.tab.push(await ev(`(()=>{const a=document.activeElement;const l=a.closest('label');const s=getComputedStyle(a);const sl=l?getComputedStyle(l):null;
  const vis=(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none'||(sl&&sl.outlineStyle!=='none'&&parseFloat(sl.outlineWidth)>0);return (a.id||(a.name+'='+a.value)||a.textContent.slice(0,30)||a.tagName)+(vis?'':' [FUOCO NON VISIBILE]')})()`)); }
await ev(`document.querySelector('input[name=vend]:checked').focus();1`); await tasto('ArrowDown', 'ArrowDown', 40); await attesa(200);
R.frecce = await ev(`[document.querySelector('input[name=vend]:checked').value, document.getElementById('r-tasse').textContent]`);
await attesa(900); R.annuncio = await ev(`document.getElementById('stato').textContent`);
await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await vai(PAGINA); await ev(compila(CASI.A)); await attesa(50);
R.movimentoRidotto = await ev(`[getComputedStyle(document.getElementById('res')).animationName, getComputedStyle(document.getElementById('prezzo')).transitionDuration]`);
await cmd('Emulation.setEmulatedMedia', { features: [] });
R.senzaPointer = await ev(`[...document.querySelectorAll('label.choice,button,a,input[type=radio]')].filter(e=>getComputedStyle(e).cursor!=='pointer').map(e=>e.tagName+'.'+e.className)`);
R.rete = await ev(`[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).host))]`); R.memoria = await ev(`[document.cookie, (()=>{try{return localStorage.length}catch(e){return 'n/d'}})()]`);
// iframe
await vp(768); await vai(OSPITE); await attesa(800); R.iframe = { apertura: await ev('msgs.slice()') };
await ev(`document.getElementById('i').contentWindow.eval(${JSON.stringify(compila(CASI.B))})`); await attesa(900);
R.iframe.dopo = await ev(`(()=>{const f=document.getElementById('i'),d=f.contentDocument;return {ultimo:msgs.slice(-1)[0],altezza:f.style.height,classe:d.documentElement.className,h1:getComputedStyle(d.querySelector('h1')).display,brand:getComputedStyle(d.querySelector('.brand')).display,corpo:Math.ceil(d.body.getBoundingClientRect().height),scorre:d.documentElement.scrollHeight>f.clientHeight+1,target:d.querySelector('.btn-link').target}})()`);
await scatta('iframe-768', 768);
// stampa
await vp(1024); await vai(PAGINA); R.pagineStampa = {};
for (const k of ['A', 'E']) { await ev(compila(CASI[k])); await attesa(350);
  const { data } = await cmd('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, paperWidth: 8.27, paperHeight: 11.69 });
  fs.writeFileSync(`${OUT}/stampa-${k}.pdf`, Buffer.from(data, 'base64')); R.pagineStampa[k] = (Buffer.from(data, 'base64').toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length; }
fs.writeFileSync(`${OUT}/rapporto.json`, JSON.stringify(R, null, 2)); console.log(JSON.stringify(R, null, 1)); ch.kill(); process.exit(0);
