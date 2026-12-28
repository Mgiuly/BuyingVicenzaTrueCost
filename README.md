# Buying in Vicenza: the true total cost (Progetto 12)

Calcolatore in inglese per chi compra casa a Vicenza: dal prezzo al totale reale, con imposte, notaio come intervallo e IMU annua a parte.
- `src/dati.js` dati di fonte (FONTI.md, NOTAIO.md) · `src/calcolo.js` motore in centesimi · `src/pagina.html`, `src/ui.js`, `src/stile*.css` interfaccia.
- `node build.mjs` → `buying-in-vicenza-true-cost.html` (file unico).
- `node --test test/` prove · `verifica/controlla.sh` controlli completi in Chrome.
Manutenzione: IMU di Vicenza a ogni delibera annuale; aliquote e misure fisse a ogni modifica normativa; termine di residenza prima casa alla pubblicazione della legge di bilancio 2027.
