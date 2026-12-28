# CASI-S2 — Motore, Progetto 12

Sosta S2, 28 dicembre 2026. Motore: `src/calcolo.js`; dati: `src/dati.js` con le fasce notaio definitive del § 3.3 (approvate da Marco il 28/12/2026). Test: `node --test test/` → **14 superati, 0 falliti**. Nessuna interfaccia.

Regole applicate (SPEC § 4 aggiornata): tutti i calcoli in centesimi interi, mezzo centesimo per eccesso; registro proporzionale arrotondato **all'euro prima del minimo**; IVA e IMU al centesimo; provvigione assente dal risultato. Fattore prezzo-valore: 1,05 × 110 = 115,5 (prima casa), 1,05 × 120 = 126 (altri casi); IMU 1,05 × 160 = 168.

## Casi A–G

| | Input | Base imposta | Imposta principale | Fisse | TaxesTotal | Notaio | Totale stimato | IMU annua |
|---|---|---|---|---|---|---|---|---|
| A | 250.000 · R 800 · prima · privato | 800 × 115,5 = 92.400,00 | 2% = 1.848,00 → 1.848 | 50 + 50 | **1.948** | 2.500–4.500 | 250.000 + 1.948 + fascia = **254.448–256.448** | 0, abitazione principale |
| B | 250.000 · R 800 · seconda · privato | 800 × 126 = 100.800,00 | 9% = 9.072,00 → 9.072 | 50 + 50 | **9.172** | 2.500–4.500 | **261.672–263.672** | 800 × 168 = 134.400 × 1,06% = **1.424,64** |
| C | 80.000 · R 300 · prima · privato | 300 × 115,5 = 34.650,00 | 2% = 693,00 → 693 < 1.000 → **1.000** | 50 + 50 | **1.100** | 2.000–3.500 | **83.100–84.600** | 0 |
| D | 300.000 · R 900 · prima · IVA | prezzo 300.000 | 4% = 12.000,00 | 200 + 200 + 200 | **12.600** | 2.500–4.500 (300.000 ≤ 300.000) | **315.100–317.100** | 0 |
| E | 400.000 · R 1.000 · seconda · IVA | prezzo 400.000 | 10% = 40.000,00 | 600 | **40.600** | 3.500–6.000 | **444.100–446.600** | 1.000 × 168 = 168.000 × 1,06% = **1.780,80** |
| F | 180.000 · R 500 · seconda · privato | 500 × 126 = 63.000,00 | 9% = 5.670,00 → 5.670 | 50 + 50 | **5.770** | 2.500–4.500 | **188.270–190.270** | 500 × 168 = 84.000 × 1,06% = **890,40** |
| G | 200.000 · R 777 · prima · privato | 777 × 115,5 = 89.743,50 | 2% = 1.794,87 → **1.795** (frazione 0,87 ≥ 0,50, per eccesso) | 50 + 50 | **1.895** | 2.500–4.500 | **204.395–206.395** | 0 |

Tutti coincidono con i valori attesi della SPEC § 5. Arrotondamento all'euro nei casi A–F: registri grezzi 1.848,00, 9.072,00, 693,00 e 5.670,00, tutti già interi, quindi la regola non cambia nulla (verificato da test).

## Test di confine

| Test | Passaggi | Esito |
|---|---|---|
| Prezzo o rendita a 0, negativi, vuoti, null, non numerici | `ok: false`, messaggio sul campo, nessun totale | superato |
| Minimo dopo arrotondamento | P 100.000 · R 432,68 · prima: base 49.974,54; 2% = 999,49 → 999 → minimo **1.000** | superato |
| Confine 150.000 | 150.000 → 2.000–3.500; 150.000,01 → 2.500–4.500 | superato |
| Confine 300.000 | 300.000 → 2.500–4.500; 300.000,01 → 3.500–6.000 | superato |
| Confine 500.000 | 500.000 → 3.500–6.000; 500.000,01 → 5.000–8.500 | superato |
| IVA, rendita qualsiasi | P 300.000 · prima · R 1 / 300 / 900 / 5.000 → TaxesTotal sempre 12.600 | superato |
| Stessi input, regimi diversi | P 300.000 · R 900 · prima. Privato: base 103.950, registro 2.079, fisse 2 righe, **2.179**. IVA: base prezzo, fisse 3 righe, **12.600** | superato |
| Provvigione | nessun campo di provvigione nel risultato | superato |

## Punti aperti

Nessuno che cambi il motore. I punti della S1 sul termine di residenza e sull'IMU 2027 restano fissati per la S4, come da RISCONTRO-S1.
