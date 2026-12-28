// Dati di fonte — Progetto 12. Ogni valore ha la sua fonte in FONTI.md / NOTAIO.md.
// Importi in centesimi di euro; aliquote come frazioni intere (numeratore/denominatore).
export const DATI = Object.freeze({
  verificatoIl: '2026-12-28',
  registro: Object.freeze({
    rivalutazione: [105, 100],            // rendita × 1,05
    moltiplicatorePrima: 110,             // prezzo-valore prima casa
    moltiplicatoreSeconda: 120,           // prezzo-valore altri casi
    aliquotaPrima: [2, 100],              // 2%
    aliquotaSeconda: [9, 100],            // 9%
    minimoCent: 100000,                   // 1.000 €
    ipotecariaCent: 5000,                 // 50 €
    catastaleCent: 5000,                  // 50 €
    arrotondaAllEuro: true                // D.Lgs. 123/2025, dal 1/1/2027 (RISCONTRO-S1 § 4)
  }),
  iva: Object.freeze({
    aliquotaPrima: [4, 100],              // 4%
    aliquotaSeconda: [10, 100],           // 10%
    registroFissoCent: 20000,             // 200 €
    ipotecariaFissaCent: 20000,           // 200 €
    catastaleFissaCent: 20000             // 200 €
  }),
  imu: Object.freeze({
    comune: 'Vicenza', anno: 2026, delibera: 'C.C. n. 135 del 22/12/2025',
    moltiplicatore: 160,
    aliquota: [106, 10000]                // 1,06%
  }),
  // Fasce notaio DEFINITIVE, approvate da Marco il 28/12/2026 (RISCONTRO-S1 § 5).
  // finoACent = estremo superiore incluso; null = oltre l'ultimo confine.
  notaio: Object.freeze([
    Object.freeze({ finoACent: 15000000, lowCent: 200000, highCent: 350000 }),
    Object.freeze({ finoACent: 30000000, lowCent: 250000, highCent: 450000 }),
    Object.freeze({ finoACent: 50000000, lowCent: 350000, highCent: 600000 }),
    Object.freeze({ finoACent: null,     lowCent: 500000, highCent: 850000 })
  ])
});
