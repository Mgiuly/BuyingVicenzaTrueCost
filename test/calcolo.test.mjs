import test from 'node:test';
import assert from 'node:assert/strict';
import { calcola, fasciaNotaio } from '../src/calcolo.js';

const c = e => Math.round(e * 100);
const casi = [
  ['A', { price: 250000, rendita: 800, firstHome: true,  seller: 'private' }, { base: 92400, main: 1848, taxes: 1948, n: [2500, 4500], tot: [254448, 256448], imu: 0 }],
  ['B', { price: 250000, rendita: 800, firstHome: false, seller: 'private' }, { base: 100800, main: 9072, taxes: 9172, n: [2500, 4500], tot: [261672, 263672], imuBase: 134400, imu: 1424.64 }],
  ['C', { price: 80000,  rendita: 300, firstHome: true,  seller: 'private' }, { base: 34650, grezzo: 693, main: 1000, taxes: 1100, n: [2000, 3500], tot: [83100, 84600], imu: 0 }],
  ['D', { price: 300000, rendita: 900, firstHome: true,  seller: 'vat' },     { base: 300000, main: 12000, taxes: 12600, n: [2500, 4500], tot: [315100, 317100], imu: 0 }],
  ['E', { price: 400000, rendita: 1000, firstHome: false, seller: 'vat' },    { base: 400000, main: 40000, taxes: 40600, n: [3500, 6000], tot: [444100, 446600], imuBase: 168000, imu: 1780.80 }],
  ['F', { price: 180000, rendita: 500, firstHome: false, seller: 'private' }, { base: 63000, main: 5670, taxes: 5770, n: [2500, 4500], tot: [188270, 190270], imuBase: 84000, imu: 890.40 }],
  ['G', { price: 200000, rendita: 777, firstHome: true,  seller: 'private' }, { base: 89743.50, grezzo: 1794.87, main: 1795, taxes: 1895, n: [2500, 4500], tot: [204395, 206395], imu: 0 }],
];
for (const [id, inp, x] of casi) test(`caso ${id}`, () => {
  const r = calcola(inp);
  assert.equal(r.ok, true);
  assert.equal(r.main.baseCent, c(x.base));
  if (x.grezzo !== undefined) assert.equal(r.main.grezzoCent, c(x.grezzo));
  assert.equal(r.main.amountCent, c(x.main));
  assert.equal(r.taxesTotalCent, c(x.taxes));
  assert.deepEqual([r.notary.lowCent, r.notary.highCent], x.n.map(c));
  assert.deepEqual([r.grandTotal.lowCent, r.grandTotal.highCent], x.tot.map(c));
  assert.equal(r.imu.amountCent, c(x.imu));
  if (x.imuBase) assert.equal(r.imu.baseCent, c(x.imuBase));
  if (inp.firstHome) assert.equal(r.imu.mainHome, true);
});

test('A–F: registro già intero, arrotondamento all\'euro neutro', () => {
  for (const [id, inp] of casi.filter(k => k[1].seller === 'private' && k[0] !== 'G')) {
    const r = calcola(inp); assert.equal(r.main.grezzoCent % 100, 0, id);
  }
});
test('arrotondamento all\'euro prima del minimo (registro 999,50 → 1.000; 999,49 → 999 → minimo)', () => {
  const r1 = calcola({ price: 100000, rendita: 432.68, firstHome: true, seller: 'private' }); // base 49.974,54 → 999,49
  assert.equal(r1.main.baseCent, 4997454); assert.equal(r1.main.grezzoCent, 99949);
  assert.equal(r1.main.arrotCent, 99900); assert.equal(r1.main.minimoApplicato, true); assert.equal(r1.main.amountCent, 100000);
});
test('input non validi: nessun numero', () => {
  for (const bad of [0, -1, '', null, undefined, 'abc', NaN]) {
    for (const campo of ['price', 'rendita']) {
      const inp = { price: 250000, rendita: 800, firstHome: true, seller: 'private', [campo]: bad };
      const r = calcola(inp);
      assert.equal(r.ok, false); assert.ok(r.errors[campo]);
      assert.equal(r.taxesTotalCent, undefined); assert.equal(r.grandTotal, undefined);
    }
  }
});
test('confini scaglioni notaio', () => {
  assert.deepEqual(fasciaNotaio(c(150000)), fasciaNotaio(c(1)));
  assert.equal(fasciaNotaio(c(150000)).lowCent, c(2000));
  assert.equal(fasciaNotaio(c(150000.01)).lowCent, c(2500));
  assert.equal(fasciaNotaio(c(300000)).lowCent, c(2500));
  assert.equal(fasciaNotaio(c(300000.01)).lowCent, c(3500));
  assert.equal(fasciaNotaio(c(500000)).lowCent, c(3500));
  assert.equal(fasciaNotaio(c(500000.01)).lowCent, c(5000));
  assert.equal(calcola({ price: 150000, rendita: 500, firstHome: true, seller: 'private' }).notary.highCent, c(3500));
  assert.equal(calcola({ price: 500000, rendita: 500, firstHome: true, seller: 'private' }).notary.highCent, c(6000));
});
test('regime IVA: la rendita non muove le imposte al rogito', () => {
  const t = [1, 300, 900, 5000].map(R => calcola({ price: 300000, rendita: R, firstHome: true, seller: 'vat' }).taxesTotalCent);
  assert.ok(t.every(v => v === c(12600)));
});
test('stessi input, regimi diversi non si mescolano', () => {
  const p = calcola({ price: 300000, rendita: 900, firstHome: true, seller: 'private' });
  const v = calcola({ price: 300000, rendita: 900, firstHome: true, seller: 'vat' });
  assert.equal(p.regime, 'registration'); assert.equal(p.main.baseIs, 'cadastral');
  assert.equal(p.main.baseCent, c(103950)); assert.equal(p.main.amountCent, c(2079)); assert.equal(p.taxesTotalCent, c(2179));
  assert.equal(p.fixed.length, 2); assert.equal(v.fixed.length, 3);
  assert.equal(v.regime, 'vat'); assert.equal(v.main.baseIs, 'price'); assert.equal(v.taxesTotalCent, c(12600));
});
test('la provvigione non esiste nel risultato', () => {
  const r = calcola(casi[0][1]); assert.equal(JSON.stringify(r).match(/fee|commission|provvig/i), null);
});
