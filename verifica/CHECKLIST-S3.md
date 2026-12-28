# Sosta S3 — controlli dell'interfaccia (28/12/2026)

File: `src/pagina.html`, `src/ui.js`, `src/stile.css`, `src/stile-comune.css` (copia invariata dal Progetto 11), `src/calcolo.js`, `src/dati.js` (invariati dalla S2); compilati in `buying-in-vicenza-true-cost.html` (file unico, circa 37 KB; in rete solo i font Google). Ripetere tutto: `verifica/controlla.sh`. Esiti in `verifica/s3/rapporto.json`, schermate e PDF in `verifica/s3/`.

## Casi e testi
- [x] 18 prove Node superate su 18 (14 del motore S2 e 4 sui testi).
- [x] Casi A–G a schermo: imposte, totale stimato, IMU, avvertenza prima casa, spiegazione del prezzo-valore e numero di righe uguali al motore (7 su 7).
- [x] Testi fissi del § 6 e le due integrazioni del RISCONTRO-S1 presenti parola per parola, verificato da una prova automatica sulle sorgenti. La frase sull'esenzione IVA compare due volte: sotto il campo venditore e nei limiti.
- [x] Titolo e sottotitolo come da § 7; «private valuation» presente, «free valuation» rifiutato dalla compilazione; nessun importo di provvigione.
- [x] Numeri accettati: 250,000 · 250000 · 250.000 · 250,000.50 · 250.000,50 · € 250 000. Testo, zero e negativi danno il messaggio accanto al campo e nessun numero.
- [x] Ogni voce ha la sua base: registro «2% of the cadastral value €… (rendita € × 1.05 × 110), not of the price»; minimo dichiarato quando scatta (caso C); IVA «% of the price».

## Design e larghezze
- [x] DESIGN-COMUNE v2: sfondo #2C3E50, pannello #0D1F31, foglio bianco, primario #0F766E, accento #32D296 solo sul pannello scuro, Montserrat e Open Sans, contenitore 960 px, icone SVG in linea.
- [x] 375, 768, 1024 e 1440 px (e 320), casi A, C, E: 0 tagli, 0 tabelle con scorrimento, 0 importi spezzati. Sotto i 520 px la tabella delle voci diventa una lista.
- [x] Cursore `pointer` su ogni comando: 0 eccezioni.

## Accessibilità
- [x] axe-core, WCAG 2.0, 2.1 e 2.2 A/AA e best practice: 0 violazioni e 0 controlli incompleti in 11 stati (vuoto, casi A–G, 375, 768, errori).
- [x] Tastiera: Tab in ordine di lettura (prezzo, rendita, prima casa, venditore, stampa, contatto), frecce nei gruppi a scelta, fuoco sempre visibile. Il cambio di venditore con le frecce ricalcola subito.
- [x] Risultato annunciato in una regione di stato; errori con `aria-invalid` e testo accanto al campo.
- [x] `prefers-reduced-motion`: solo dissolvenza, transizioni a 0.
- [x] Nessun cookie, nessuna memoria locale, nessun invio.

## Iframe e stampa
- [x] In iframe: classe `embedded`, eyebrow e H1 nascosti, messaggi `{source:'gb-calcolatore', type:'height', height}` a ogni variazione (2054 → 3332 px dopo il calcolo), nessuno scorrimento interno; il contatto apre con `target="_top"`.
- [x] Stampa A4 (casi A ed E): 2 pagine con data, input, ipotesi, totali, tabella delle voci, IMU, provvigione, avvertenze, limiti per intero, fonti e contatti dell'agenzia.
