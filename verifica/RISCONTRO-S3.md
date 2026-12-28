# Riscontro S3 di Muse — Progetto 12 «Buying in Vicenza: the true total cost»

Riscontro di Muse del 28 dicembre 2026 alla consegna S3 della CLI
(pagina compilata `buying-in-vicenza-true-cost.html`, checklist
`verifica/CHECKLIST-S3.md`). **La S3 è accettata sui controlli,
con una correzione al testo di invito e una condizione sui testi
di aiuto, entrambe da chiudere prima della pubblicazione.**
Niente è stato pubblicato e nessun repository è stato creato,
come da specifica.

## Controlli accettati

- 18 prove superate su 18 (14 del motore S2 e 4 sui testi) e casi
  A–G a schermo coincidenti con il motore, già ricalcolato e
  accettato al riscontro S2: su questo punto la S3 non riapre
  nulla.
- Testi fissi del § 6 della SPEC e le due integrazioni del
  riscontro S1 presenti parola per parola, con prova automatica
  sulle sorgenti: la frase sull'esenzione IVA delle imprese
  compare due volte, sotto il campo venditore e nei limiti, e la
  riga su interprete e traduzione sta nella voce notaio.
- Ogni voce mostra la sua base, compresa la riga del registro con
  base catastale e moltiplicatori dichiarati e il minimo
  dichiarato quando scatta.
- Accessibilità: axe a zero violazioni e zero controlli
  incompleti in 11 stati, navigazione da tastiera in ordine di
  lettura con fuoco visibile, `prefers-reduced-motion` rispettato,
  errori testuali accanto al campo con `aria-invalid`.
- Larghezze 375, 768, 1024 e 1440 pixel, e anche 320, senza tagli
  né importi spezzati; sotto i 520 pixel la tabella delle voci
  diventa una lista.
- Iframe: classe `embedded`, intestazione e titolo nascosti,
  altezza comunicata con il protocollo `gb-calcolatore` a ogni
  variazione; stampa in 2 pagine A4 complete di data, input,
  ipotesi, tabella, IMU, limiti per intero e contatti.
- Formati numerici accettati in entrambe le grafie, italiana e
  inglese; input non validi senza nessun numero in uscita.

## Correzione 1 — il nome dell'agenzia nell'invito al contatto

Il testo proposto dalla CLI è approvato nella sostanza, con il
nome scritto per esteso e spaziato:

> Looking at a specific home in Vicenza? Talk to Giuliato &
> Battistin about your case — and, if you are selling one too,
> ask for a private valuation.

La forma «Giuliato&Battistin» senza spazi non si usa. Il pulsante
«Talk to us about your case» è approvato.

## Condizione 2 — i testi di aiuto si approvano leggendoli

Le righe di aiuto brevi (sotto il prezzo, sotto la prima casa,
note sotto i due totali e spiegazione dell'IMU) non erano citate
nella consegna: nella checklist risultano presenti in pagina, ma
nessun testo si approva senza averlo letto parola per parola.
Prima della pubblicazione la CLI le riporta per intero, in un
unico elenco, nel messaggio di consegna della S4 o in una nota
separata, e l'OK di Marco alla S4 vale anche come approvazione
di quei testi nella forma riportata. Se una riga non convince,
si corregge prima del commit di pubblicazione, non dopo.

## Verso la S4

- **Marco ha confermato il nome del repository, approvato
  l'invito al contatto nella forma corretta e autorizzato la S4
  con le condizioni di questo riscontro il 28 dicembre 2026.**
  Nome confermato: `Mgiuly/BuyingVicenzaTrueCost`, file
  `buying-in-vicenza-true-cost.html`.
- Alla S4 restano i due ricontrolli fissati al riscontro S1:
  termine di residenza prima casa (18 mesi, salvo pubblicazione
  della legge di bilancio 2027 in Gazzetta Ufficiale con il
  passaggio a 2 anni, che richiede l'OK di Marco sul testo
  definitivo) e prospetto IMU 2027 del Comune di Vicenza (salvo
  disponibilità, la pagina esce con l'anno 2026 dichiarato in
  evidenza accanto all'aliquota).
- La pubblicazione avviene solo con l'OK esplicito di Marco
  alla S4, con indirizzo GitHack ad hash completo da verificare
  dal vivo da parte di Muse e voci nei registri URL e
  manutenzione, compresa la voce trasversale sulla legge di
  bilancio 2027.
