# Riscontro S1 di Muse — Progetto 12 «Buying in Vicenza: the true total cost»

Riscontro di Muse del 28 dicembre 2026 alla consegna S1 della CLI.
La S1 è accettata nei dati, con le quattro decisioni qui sotto, che
la CLI recepisce prima della S2. Le fasce notaio del punto 5 sono
proposte come definitive e diventano tali con l'OK di Marco a
questo riscontro. Nessuna interfaccia è stata scritta, come da
specifica.

## 1. Venditore impresa: il punto della CLI è corretto e si accoglie

Verificato da Muse alla fonte primaria indicata dalla CLI
(Agenzia delle Entrate, «L'acquisto di una casa: le imposte»): la
regola generale per le cessioni di abitazioni da parte di imprese
è l'esenzione IVA, con registro proporzionale e ipotecaria e
catastale da 50 euro come per il privato; l'IVA si applica solo
alle cessioni delle imprese costruttrici o di ripristino entro
5 anni dall'ultimazione dei lavori, oppure oltre i 5 anni se il
venditore sceglie l'IVA nell'atto, e agli alloggi sociali con
opzione IVA.

Decisione: nessun quinto input. Le due opzioni del campo venditore
diventano:

- «Private seller» — invariata;
- «Builder or developer — sale with VAT» — sostituisce «Company or
  developer».

Sotto il campo e nei limiti entra questa frase, parola per parola:

> Buying from a company does not always mean VAT. A company sale
> is usually VAT-exempt and is taxed like a private sale, unless
> the company built or restored the home and sells within five
> years of the end of the works, or the seller chooses to charge
> VAT. If your seller is a company selling without VAT, use the
> private-seller calculation.

Il motore non cambia: il regime di registro copre già, con le
stesse cifre, il privato e l'impresa in esenzione.

## 2. Termine di residenza prima casa: nessuna modifica ora

Il passaggio da 18 mesi a 2 anni è nel testo della legge di
bilancio 2027 approvato dalla sola Camera; il voto del Senato è
atteso nei prossimi giorni e la norma non è legge finché non è
pubblicata in Gazzetta Ufficiale. Decisione, coerente con la
disciplina già in vigore per gli altri progetti: il testo fisso
resta «within 18 months of the deed», il Progetto 12 entra
nell'elenco trasversale degli aggiornamenti alla pubblicazione
della legge di bilancio 2027 in Gazzetta Ufficiale (voce da
aggiungere nel Registro di manutenzione alla S4), e la modifica
del testo entra solo dopo quella pubblicazione e con l'OK di
Marco sul testo definitivo. La CLI non predispone interruttori
spenti: è una frase, si cambia alla fonte quando la legge c'è.

## 3. IMU 2027: ricontrollo in S4, anno dichiarato in pagina

Accolto il punto della CLI: la delibera 135/2025 e il prospetto
ministeriale confermano per il 2026 l'1,06% come unico dato
vigente, e il prospetto 2027 non è ancora pubblicato. La pagina
dichiara già che l'aliquota è quella di Vicenza per il 2026, e
così resta. Alla S4, prima della pubblicazione, la CLI ricontrolla
il prospetto 2027: se è disponibile, aggiorna dato e anno con
riscontro di Muse; se non lo è, la pagina esce con l'anno 2026
dichiarato in evidenza accanto all'aliquota, mai come dato
corrente senza anno.

## 4. Arrotondamento del registro all'euro: accolto, con caso nuovo

Verificato da Muse sul testo unico D.Lgs. 123/2025, articolo 45,
in vigore dal 1° gennaio 2027: l'imposta di registro si liquida
con arrotondamento all'unità di euro, per difetto se la frazione
è inferiore a 50 centesimi e per eccesso se non inferiore. Poiché
la pagina andrà in linea nel 2027, il motore nasce già con questa
regola e la SPEC si corregge di conseguenza: l'arrotondamento al
centesimo resta per IVA, IMU e passaggi interni, ma l'imposta di
registro proporzionale si arrotonda all'euro **prima** del
confronto con il minimo di 1.000 euro.
I casi A–F non cambiano, perché tutti i loro registri cadono
sull'euro intero: la CLI lo dichiara in CASI-S2.md mostrandolo.
Caso aggiuntivo obbligatorio in S2:

- **G) Arrotondamento all'euro.** P = 200.000; R = 777; prima
  casa; privato. Base 89.743,50; registro grezzo 1.794,87,
  arrotondato **1.795**; TaxesTotal **1.895**; notaio secondo la
  fascia del punto 5, 2.500–4.500; totale stimato
  **204.395–206.395**; IMU: riga a zero.

## 5. Fasce notaio proposte: riscontro favorevole, OK a Marco

Le fasce proposte dalla CLI correggono il difetto giusto: i
minimi provvisori erano sopra i preventivi più bassi raccolti,
e i massimi alti hanno una ragione specifica per questo
pubblico, perché il compratore che non comprende l'italiano
richiede per legge interprete e traduzione dell'atto, e quel
costo sta dentro la fascia. La definizione della voce in SPEC
si integra di conseguenza: la fascia comprende, quando serve,
interprete e traduzione, e la pagina lo dichiara in una riga:

> The range allows for the interpreter and the translation of
> the deed, which a buyer who does not understand Italian
> legally needs when signing.

Fasce proposte, sottoposte all'OK di Marco con questo riscontro:

- fino a 150.000 euro: 2.000–3.500 euro;
- 150.001–300.000 euro: 2.500–4.500 euro;
- 300.001–500.000 euro: 3.500–6.000 euro;
- oltre 500.000 euro: 5.000–8.500 euro.

La CLI ha ragione anche sul metodo: nessuna fonte online vale
quanto le parcelle reali dei rogiti dell'agenzia. Se Marco vuole
quel confronto prima dell'OK, le fasce restano proposte e la S2
parte solo sui totali imposte, con i totali stimati da chiudere
al suo riscontro sulle parcelle; se Marco approva ora, le fasce
sono definitive e valgono i totali ricalcolati qui sotto.

Totali stimati A–F con le fasce proposte (imposte invariate,
ricalcolati da Muse il 28 dicembre 2026):

- A) notaio 2.500–4.500 → totale **254.448–256.448**;
- B) notaio 2.500–4.500 → totale **261.672–263.672**;
- C) notaio 2.000–3.500 → totale **83.100–84.600**;
- D) notaio 2.500–4.500 → totale **315.100–317.100**;
- E) notaio 3.500–6.000 → totale **444.100–446.600**;
- F) notaio 2.500–4.500 → totale **188.270–190.270**.

Nota di confine, da applicare in S2: gli scaglioni si leggono
«fino a 150.000», «oltre 150.000 e fino a 300.000», «oltre
300.000 e fino a 500.000», «oltre 500.000», come già in SPEC per
le fasce provvisorie; le etichette «150.001» della tabella CLI
sono solo un modo di scriverli, non scaglioni diversi.

## 6. Registro fisso IVA e resto della S1

Confermato senza rilievi: registro fisso 200 euro nel regime IVA
alla fonte Agenzia delle Entrate e testo unico D.Lgs. 123/2025,
totale imposte fisse 600 euro; IMU Vicenza 2026 all'1,06% con la
delibera 135 del 22 dicembre 2025 come unica delibera per il
2026; aliquote, minimo di 1.000 euro e moltiplicatori invariati
nel nuovo testo unico, con la sola rinumerazione degli articoli,
che la pagina non cita e quindi non richiede modifiche.

## 7. Istruzione per la S2

Con l'OK di Marco a questo riscontro, la CLI procede alla S2:
motore con le decisioni dei punti 1 e 4, casi A–G e test di
confine in CASI-S2.md con i passaggi in chiaro, fasce notaio del
punto 5 in `src/dati.js` se approvate, e stop per il ricalcolo
di Muse. Nessuna interfaccia in S2.
