// Motore — Progetto 12, SPEC § 4 con le decisioni del RISCONTRO-S1.
// Lavora in centesimi interi; nessun float nei passaggi monetari.
import { DATI } from './dati.js';

// Divisione intera con arrotondamento al più vicino, mezzi per eccesso (valori ≥ 0).
export function roundDiv(n, d) { return Math.floor((2 * n + d) / (2 * d)); }

// Euro (numero o stringa) → centesimi interi, oppure null se non valido, vuoto, zero o negativo.
export function toCent(v) {
  if (v === null || v === undefined) return null;
  const s = typeof v === 'string' ? v.trim().replace(/[\s,€]/g, '') : v;
  if (s === '') return null;
  const n = Number(s);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100);
}

export function fasciaNotaio(pCent) {
  return DATI.notaio.find(f => f.finoACent === null || pCent <= f.finoACent);
}

// input: { price, rendita, firstHome: boolean, seller: 'private' | 'vat' }
export function calcola(input) {
  const errors = {};
  const P = toCent(input.price), R = toCent(input.rendita);
  if (P === null) errors.price = 'Enter the purchase price in euros, above zero.';
  if (R === null) errors.rendita = 'Enter the rendita catastale in euros, above zero.';
  if (typeof input.firstHome !== 'boolean') errors.firstHome = 'Choose whether this will be your first home in Italy.';
  if (input.seller !== 'private' && input.seller !== 'vat') errors.seller = 'Choose the type of seller.';
  if (Object.keys(errors).length) return { ok: false, errors };

  const prima = input.firstHome;
  let main, fixed;
  if (input.seller === 'private') {
    const g = DATI.registro;
    const molt = prima ? g.moltiplicatorePrima : g.moltiplicatoreSeconda;
    const baseCent = roundDiv(R * g.rivalutazione[0] * molt, g.rivalutazione[1]);
    const [an, ad] = prima ? g.aliquotaPrima : g.aliquotaSeconda;
    const grezzoCent = roundDiv(baseCent * an, ad);
    const arrotCent = g.arrotondaAllEuro ? roundDiv(grezzoCent, 100) * 100 : grezzoCent;
    const minimoApplicato = arrotCent < g.minimoCent;
    main = { kind: 'registration', baseCent, baseIs: 'cadastral', rate: [an, ad],
             grezzoCent, arrotCent, minimoApplicato,
             amountCent: Math.max(g.minimoCent, arrotCent) };
    fixed = [{ kind: 'mortgageRegistry', amountCent: g.ipotecariaCent },
             { kind: 'cadastral', amountCent: g.catastaleCent }];
  } else {
    const v = DATI.iva;
    const [an, ad] = prima ? v.aliquotaPrima : v.aliquotaSeconda;
    main = { kind: 'vat', baseCent: P, baseIs: 'price', rate: [an, ad],
             amountCent: roundDiv(P * an, ad) };
    fixed = [{ kind: 'registrationFixed', amountCent: v.registroFissoCent },
             { kind: 'mortgageRegistry', amountCent: v.ipotecariaFissaCent },
             { kind: 'cadastral', amountCent: v.catastaleFissaCent }];
  }
  const fixedCent = fixed.reduce((s, f) => s + f.amountCent, 0);
  const taxesTotalCent = main.amountCent + fixedCent;
  const f = fasciaNotaio(P);
  const notary = { lowCent: f.lowCent, highCent: f.highCent };
  const grandTotal = { lowCent: P + taxesTotalCent + f.lowCent, highCent: P + taxesTotalCent + f.highCent };

  let imu;
  if (prima) imu = { mainHome: true, amountCent: 0 };
  else {
    const m = DATI.imu;
    const baseCent = roundDiv(R * DATI.registro.rivalutazione[0] * m.moltiplicatore, DATI.registro.rivalutazione[1]);
    imu = { mainHome: false, baseCent, rate: m.aliquota, amountCent: roundDiv(baseCent * m.aliquota[0], m.aliquota[1]) };
  }
  return { ok: true, regime: input.seller === 'private' ? 'registration' : 'vat',
           priceCent: P, renditaCent: R, main, fixed, fixedCent, taxesTotalCent,
           notary, grandTotal, imu };
}

// Visualizzazione in euro interi (mezzo euro per eccesso).
export function euroInteri(cent) { return roundDiv(cent, 100); }
