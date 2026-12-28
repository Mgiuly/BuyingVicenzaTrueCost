// I testi fissi della SPEC § 6 e del RISCONTRO-S1 compaiono parola per parola (sorgenti pagina e ui).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const norm = (s) => s.replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/&amp;/g, '&').trim();
const blocchi = (md) => [...md.matchAll(/(?:^> .*\n?)+/gm)].map((m) => norm(m[0].replace(/^> ?/gm, ' ')));
const spec = readFileSync(new URL('../SPEC-CLI.md', import.meta.url), 'utf8');
const s6 = spec.slice(spec.indexOf('## 6. Testi fissi'), spec.indexOf('## 7.'));
const ris = readFileSync(new URL('../RISCONTRO-S1.md', import.meta.url), 'utf8');
const pagina = norm(readFileSync(new URL('../src/pagina.html', import.meta.url), 'utf8') + ' ' + readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8')).replace(/' \+ '/g, '');
const testi = [...blocchi(s6), ...blocchi(ris)];
test('testi fissi presenti: ' + testi.length, () => { for (const t of testi) assert.ok(pagina.includes(t), 'manca: ' + t.slice(0, 70)); });
test('frase esenzione IVA due volte (campo e limiti)', () => {
  const t = blocchi(ris).find((x) => x.startsWith('Buying from a company'));
  assert.equal(pagina.split(t).length - 1, 2);
});
test('titolo e sottotitolo', () => {
  assert.ok(pagina.includes('<h1>Buying in Vicenza: the true total cost</h1>'));
  assert.ok(pagina.includes('From the listing price to what you really pay — tax, notary and annual charges, line by line'));
});
test('nessun «free valuation», sì «private valuation»', () => { assert.ok(!/free valuation/i.test(pagina)); assert.ok(/private valuation/.test(pagina)); });
