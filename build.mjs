// Genera buying-in-vicenza-true-cost.html (file unico autonomo) da src/.
import { readFileSync, writeFileSync } from 'node:fs';
const leggi = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const js = (f) => leggi(f).replace(/^import .*$/gm, '').replace(/^export /gm, '');
const html = leggi('src/pagina.html')
  .replace('/*STILE_COMUNE*/', () => leggi('src/stile-comune.css'))
  .replace('/*STILE*/', () => leggi('src/stile.css'))
  .replace('/*DATI*/', () => js('src/dati.js'))
  .replace('/*CALCOLO*/', () => js('src/calcolo.js'))
  .replace('/*UI*/', () => leggi('src/ui.js'))
  .replace('/*MOTION_KIT*/', () => leggi('motion-kit.js'));
const AMMESSI = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com', 'https://giuliatobattistin.it/en/contacts', 'https://cal.com/marco-giuliato-rhqsn0/primo-contatto-informativo', 'https://wa.me/390444525447?text='];
const ext = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)/g)].map((m) => m[1]).filter((u) => !AMMESSI.some((a) => u.startsWith(a)));
if (ext.length) { console.error('Riferimento esterno non ammesso', ext); process.exit(1); }
for (const v of [/free valuation/i, /hurry|act now|best deal|don.t miss|guaranteed saving/i, /\b\d+(\.\d+)?\s?% (agency|fee|commission)/i]) if (v.test(html)) { console.error('Lessico vietato:', v); process.exit(1); }
writeFileSync(new URL('buying-in-vicenza-true-cost.html', import.meta.url), html);
console.log('scritto buying-in-vicenza-true-cost.html', html.length, 'caratteri');
