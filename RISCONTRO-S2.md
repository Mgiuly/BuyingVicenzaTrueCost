# Riscontro S2 di Muse — Progetto 12 «Buying in Vicenza: the true total cost»

Ricalcolo indipendente di Muse del 28 dicembre 2026 sulla
consegna S2 della CLI (CASI-S2.md, motore `src/calcolo.js`, dati
`src/dati.js`, 14 test dichiarati superati). **S2 accettata senza
correzioni. La S3 è autorizzata.**

## Ricalcolo dei casi A–G

Tutti i valori coincidono al centesimo con i valori attesi della
SPEC-CLI.md § 5 aggiornata al riscontro S1:

- A) Base 92.400, registro 1.848, TaxesTotal 1.948, totale stimato
  254.448–256.448, IMU riga a zero.
- B) Base 100.800, registro 9.072, TaxesTotal 9.172, totale
  261.672–263.672, IMU 1.424,64.
- C) Base 34.650, registro grezzo 693 sotto il minimo, applicato
  1.000, TaxesTotal 1.100, totale 83.100–84.600.
- D) IVA 4% su 300.000 = 12.000, fisse 600, TaxesTotal 12.600,
  totale 315.100–317.100, con 300.000 esatti nello scaglione
  notaio inferiore.
- E) IVA 10% su 400.000 = 40.000, TaxesTotal 40.600, totale
  444.100–446.600, IMU 1.780,80.
- F) Base 63.000, registro 5.670, TaxesTotal 5.770, totale
  188.270–190.270, IMU 890,40.
- G) Base 89.743,50, registro grezzo 1.794,87 arrotondato
  all'euro a 1.795 prima del minimo, TaxesTotal 1.895, totale
  204.395–206.395.

## Test di confine ricalcolati

- Minimo dopo arrotondamento, test aggiunto dalla CLI oltre la
  SPEC e accolto: rendita 432,68 in prima casa, base 49.974,54,
  registro grezzo 999,49, arrotondato a 999, quindi minimo 1.000.
  L'ordine delle operazioni è quello deciso al riscontro S1.
- Scaglioni notaio: 150.000, 300.000 e 500.000 esatti cadono
  nello scaglione inferiore; un centesimo in più passa al
  successivo.
- Regime IVA indifferente alla rendita: a prezzo 300.000 e prima
  casa, TaxesTotal 12.600 con rendita 1, 300, 900 e 5.000.
- Regimi separati a parità di input (300.000, rendita 900, prima
  casa): privato TaxesTotal 2.179 sul valore catastale (base
  103.950, registro 2.079, fisse 100); impresa con IVA
  TaxesTotal 12.600 sul prezzo (fisse 600).
- Input vuoti, zero, negativi o non numerici: nessun numero in
  uscita, solo il messaggio sul campo, come da SPEC § 2.
- Provvigione assente dal risultato, come da SPEC § 1.2.

## Istruzione per la S3

La CLI procede alla S3: interfaccia completa secondo la SPEC
§§ 2, 6 e 7 e il DESIGN-COMUNE v2, con i testi fissi della SPEC
§ 6 più le due integrazioni del riscontro S1 (frase sull'esenzione
IVA delle imprese sotto il campo venditore e nei limiti, parola
per parola; riga su interprete e traduzione nella voce notaio),
controlli alle larghezze 375, 768, 1024 e 1440 pixel, classe
`embedded` con postMessage `gb-calcolatore`, riepilogo
stampabile, checklist di accessibilità e axe a zero violazioni.
Stop alla S3, prima della pubblicazione: nessuna pubblicazione
senza l'OK esplicito di Marco alla S4. I ricontrolli su termine
di residenza e prospetto IMU 2027 restano fissati per la S4.
