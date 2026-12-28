# SPEC-CLI — Progetto 12 «Buying in Vicenza: the true total cost»

Specifica per la CLI Perplexity, scritta da Muse il 28 dicembre 2026.
Studio approvato da Marco il 28 dicembre 2026, nella forma con il
notaio dentro il totale come intervallo e l'IMU separata tra i costi
annui (l'alternativa con il notaio fuori dal totale è stata scartata
da Marco scegliendo l'approvazione dello studio).
Cartella di lavoro: `12-buying-true-cost`.
Repository previsto: `Mgiuly/BuyingVicenzaTrueCost` (pubblico, nome da
confermare da Marco alla sosta S4, prima della pubblicazione).
File unico previsto: `buying-in-vicenza-true-cost.html`, pubblicazione
via GitHack con hash completo del commit, solo dopo OK esplicito di
Marco.
Lingua del prodotto: **solo inglese**. Comunicazioni con Marco: in
italiano. Design: DESIGN-COMUNE.md v2 — sfondo #2C3E50, pannello
#0D1F31, risultati su foglio bianco, primario #0F766E, accento
#32D296, Montserrat/Open Sans, contenitore 960px, classe `embedded`
con postMessage `{source:'gb-calcolatore', type:'height', height}`.
Costruzione via CLI Perplexity sul Mac di Marco. Tetto crediti
proposto: 3.000 (PIANO-CREDITI.md da produrre in S1).
Specifica di Marco per tutte le utility: devono essere utili, non
troppo tecniche. Questa pagina ha quattro soli input e risponde in
linguaggio piano; ogni tecnicismo inevitabile è spiegato in una riga.

## 1. Scopo e decisioni chiuse

### 1.1 La domanda

Lo strumento risponde, per un compratore straniero che guarda case a
Vicenza — in primo luogo la comunità anglofona e americana legata a
Caserma Ederle e USAG Italy — a una sola domanda: «The listing says
€250,000. What will I actually pay?». Dal prezzo dell'annuncio al
totale reale, voce per voce: è la versione inglese, ridotta e
autonoma, del «costo vero» d'acquisto già trattato nel Progetto 3,
costruita per chi non conosce il sistema italiano e non sa che in
Italia le imposte spesso non si pagano sul prezzo.

### 1.2 Decisioni (studio approvato da Marco, non ridiscutere)

1. **Due numeri, non uno.** La pagina mostra prima il totale delle
   imposte e delle imposte fisse, esatto sugli input, e poi il totale
   stimato di acquisto (prezzo + imposte + notaio) come intervallo,
   perché il notaio è una forchetta e non un importo puntuale.
2. **Il notaio sta dentro il totale, come intervallo.** Le fasce del
   § 3.3 sono provvisorie e servono a verificare l'aritmetica: la
   CLI le sottopone a riscontro in S1 con fonti e proposta motivata,
   e le fasce definitive sono quelle approvate al riscontro S1,
   prima della S3. Nessuna fascia entra nell'interfaccia senza
   quell'approvazione.
3. **L'IMU sta fuori dal totale di acquisto**, in un riquadro
   separato dei costi annui, perché è un costo ricorrente e non una
   spesa al rogito.
4. **La provvigione non ha importo.** Compare solo la formula
   approvata tradotta, «terms agreed in advance, together and in
   writing», e la riga resta fuori da ogni totale numerico.
5. **Il caso lusso è escluso e dichiarato, non calcolato.** Con
   quattro soli input la pagina non chiede la categoria catastale:
   le abitazioni di lusso (A/1, A/8, A/9) non hanno le agevolazioni
   prima casa, pagano l'IVA al 22% nel regime da impresa e pagano
   l'IMU anche come abitazione principale. La pagina lo dichiara
   nei limiti (§ 6) e non produce per quel caso un numero che
   sembrerebbe valido. Nessun quinto input per gestirlo.

## 2. Input — quattro, nessun altro

1. **Purchase price** (€): il prezzo dell'annuncio o concordato.
2. **Cadastral income — rendita catastale** (€): con il testo di
   aiuto del § 6 sempre visibile sotto il campo, perché chi arriva
   da fuori non sa che cosa sia né dove si trovi.
3. **First home (prima casa)**: sì/no. Vale come ipotesi dichiarata
   dell'utente: la pagina non certifica i requisiti e mostra
   l'avvertenza del § 6 accanto al risultato quando la risposta
   è «sì».
4. **Seller**: privato o impresa con IVA («Private seller» /
   «Builder or developer — sale with VAT»). Da questa scelta
   dipende il regime: registro sul prezzo-valore oppure IVA sul
   prezzo. La dicitura è quella corretta al riscontro S1 del
   28 dicembre 2026 (RISCONTRO-S1.md, punto 1): la vendita di
   un'impresa è di regola esente IVA e si calcola come quella da
   privato, e la pagina lo dichiara con la frase fissata in quel
   riscontro, sotto il campo e nei limiti.

Nessun altro input e nessun dato personale. Il calcolo è interamente
nel browser. Valori vuoti, zero o negativi in prezzo o rendita non
producono nessun numero e mostrano un messaggio in linguaggio piano
accanto al campo. Il risultato si aggiorna a ogni modifica.
La pagina è per le abitazioni: categorie non residenziali, terreni
e pertinenze acquistate separatamente sono fuori ambito e sono
dichiarati nei limiti.

## 3. Dati e regole di fonte

### 3.1 Regime di registro (venditore privato) — già verificato

Sistema del prezzo-valore, già verificato nel Progetto 3 e qui non
ridiscusso: base imponibile = rendita × 1,05 × 110 (prima casa) o
× 120 (seconda casa); imposta di registro 2% (prima casa) o 9%
(seconda casa), con minimo di 1.000 euro; imposta ipotecaria 50 euro
e imposta catastale 50 euro.
Casi di riscontro chiusi del Progetto 3, rendita 800 euro: prima
casa base 92.400 euro, registro 1.848 euro, totale imposte 1.948
euro; seconda casa base 100.800 euro, registro 9.072 euro, totale
imposte 9.172 euro. Sono i casi A e B del § 5.

Il prezzo-valore si applica agli acquisti da privato di abitazioni
da parte di persone fisiche: la pagina lo dichiara come ipotesi del
regime ordinario mostrato e rinvia al notaio per i casi in cui non
si applica. Se l'utente inserisce una rendita che produce una base
superiore al prezzo, la pagina non corregge nulla e non commenta:
il motore applica le formule e il notaio resta l'autorità sul caso.

### 3.2 Regime IVA (venditore impresa)

Base imponibile: il prezzo, mai la base catastale. IVA 4% (prima
casa non di lusso) o 10% (seconda casa e casi ordinari non prima
casa); il 22% del caso lusso è escluso secondo il § 1.2.5.
Imposte fisse nel regime IVA: registro 200 euro, ipotecaria 200
euro, catastale 200 euro, totale fisso 600 euro. La riga del
registro fisso da 200 euro è un completamento di Muse rispetto al
concetto iniziale, che elencava solo ipotecaria e catastale: in S1
la CLI la verifica alla fonte primaria e la registra in FONTI.md;
se la fonte la smentisse, la CLI si ferma e segnala il punto in
testa alla consegna S1, senza costruire il motore su una base
contestata.

### 3.3 Notaio — fasce definitive (riscontro S1, OK di Marco)

Definizione vincolante della voce: onorario e spese dell'atto del
notaio, IVA sull'onorario compresa, **escluse** le imposte
sull'acquisto già elencate separatamente dal motore, che il notaio
riscuote ma che non sono un suo compenso. La fascia comprende,
quando serve, l'interprete e la traduzione dell'atto, che il
compratore che non comprende l'italiano richiede per legge, e la
pagina lo dichiara con la riga fissata nel RISCONTRO-S1.md,
punto 5. La pagina dichiara che le tariffe notarili sono libere
e che la fascia è una stima: nessuna tariffa ufficiale esiste.

Fasce definitive, proposte dalla CLI in S1 con NOTAIO.md,
riscontrate da Muse e approvate da Marco il 28 dicembre 2026:

- fino a 150.000 euro: 2.000–3.500 euro;
- oltre 150.000 e fino a 300.000 euro: 2.500–4.500 euro;
- oltre 300.000 e fino a 500.000 euro: 3.500–6.000 euro;
- oltre 500.000 euro: 5.000–8.500 euro.

### 3.4 IMU Vicenza — dato locale già verificato

Aliquota del Comune di Vicenza per il 2026 sul canone libero e caso
ordinario: 1,06% (delibera n. 135 del 22 dicembre 2025), già
verificata nel Progetto 2 e qui non ridiscussa. Base IMU per le
abitazioni: rendita × 1,05 × 160.
Regole di presentazione: per la prima casa dichiarata dall'utente
la pagina mostra «€0 a year as your main home — unless the home is
in a luxury cadastral category (A/1, A/8 or A/9)» e non un numero;
per la seconda casa mostra base, aliquota e imposta annua. L'IMU
è un dato del Comune di Vicenza: la pagina lo dichiara e non lo
presenta come valido per altri comuni. In S1 la CLI verifica solo
che alla data di costruzione non esista una delibera comunale più
recente per il 2026 e registra l'esito in FONTI.md.
Controllo incrociato: rendita 800 euro, seconda casa → base
134.400 euro, IMU annua 1.424,64 euro (casi B, E, F del § 5).

### 3.5 Aggiornamenti normativi — solo verifica, in S1

In S1 la CLI verifica, sulle fonti primarie, solo se dopo il
27 dicembre 2026 siano intervenuti aggiornamenti che cambiano le
regole dei §§ 3.1, 3.2 e 3.4 (aliquote, minimo del registro, misure
fisse, moltiplicatori prezzo-valore e IMU, delibera IMU di
Vicenza), e dichiara le fonti in FONTI.md e, in forma breve, nella
pagina stessa. Le regole già verificate non si ridiscutono senza
una fonte più recente che le smentisca: in quel caso la CLI si
ferma e segnala il punto in testa alla consegna S1.

## 4. Motore — formule vincolanti

Notazione: `P` = prezzo; `R` = rendita; `prima` = prima casa sì/no;
`regime` = registro o IVA. Arrotondamento al centesimo per riga
(per eccesso sui mezzi centesimi), come nei Progetti 6, 7 e 8.
Visualizzazione in euro interi, totali compresi; i test lavorano
sui centesimi.

### 4.1 Regime di registro

- `Base = R × 1,05 × (110 se prima, altrimenti 120)`.
- Imposta grezza: `Base × 2%` se prima casa, `Base × 9%` se
  seconda casa. L'imposta si arrotonda all'unità di euro, per
  difetto se la frazione è inferiore a 50 centesimi e per eccesso
  se non inferiore (testo unico D.Lgs. 123/2025, articolo 45, in
  vigore dal 1° gennaio 2027; correzione del riscontro S1,
  RISCONTRO-S1.md punto 4), e solo dopo si applica il minimo:
  `Registro = max(1.000, imposta arrotondata all'euro)`.
  L'arrotondamento al centesimo resta per IVA, IMU e passaggi
  interni diversi da questa imposta.
- `Fisse = 50 + 50 = 100`.
- `TaxesTotal = Registro + Fisse`.

### 4.2 Regime IVA

- `IVA = P × 4%` se prima casa; `IVA = P × 10%` se seconda casa.
- `Fisse = 200 + 200 + 200 = 600` (registro, ipotecaria, catastale).
- `TaxesTotal = IVA + Fisse`.
- La rendita non entra in questo regime per le imposte al rogito;
  entra solo nell'eventuale calcolo IMU del § 4.4.

### 4.3 Notaio e totale stimato

- `NotaryLow` e `NotaryHigh` dalla fascia dello scaglione di `P`
  secondo il § 3.3, nella versione approvata al riscontro S1.
- `GrandTotalLow = P + TaxesTotal + NotaryLow`.
- `GrandTotalHigh = P + TaxesTotal + NotaryHigh`.
- La provvigione non entra in nessuna delle due cifre (§ 1.2.4).

### 4.4 IMU annua (riquadro separato, mai nei totali)

- Se prima casa: riga a zero con la clausola lusso del § 3.4.
- Se seconda casa: `IMUBase = R × 1,05 × 160`;
  `IMU = IMUBase × 1,06%`, arrotondata al centesimo.

### 4.5 Ordine e forma dell'uscita

Sul foglio bianco, in quest'ordine: totale imposte esatto
(«Taxes and fixed charges: €…»); totale stimato come intervallo
(«Estimated total to buy: €… – €…»); tabella delle voci con base
e aliquota di ciascuna riga (prezzo, imposta principale con la
sua base dichiarata, imposte fisse, notaio come intervallo);
riquadro IMU dei costi annui; riga della provvigione con la sola
formula; avvertenze e limiti; contatto. Nessuna voce è mostrata
senza la sua base: nel regime di registro la tabella dice che
l'imposta è calcolata sul valore catastale e non sul prezzo, ed
è la spiegazione che dà senso allo strumento.

## 5. Casi di prova per la S2 — valori attesi di Muse

Calcolati da Muse il 28 dicembre 2026 con le formule del § 4 e
le fasce definitive del § 3.3 approvate al riscontro S1;
ricalcolo indipendente eseguito e coincidente.

- **A) Prima casa da privato (caso chiuso del Progetto 3).**
  P = 250.000; R = 800; prima casa; privato. Base 92.400;
  registro 2% = 1.848; TaxesTotal **1.948**; notaio 2.500–4.500;
  totale stimato **254.448–256.448**; IMU: riga a zero da
  abitazione principale.
- **B) Seconda casa da privato (caso chiuso del Progetto 3).**
  P = 250.000; R = 800; seconda casa; privato. Base 100.800;
  registro 9% = 9.072; TaxesTotal **9.172**; notaio 2.500–4.500;
  totale stimato **261.672–263.672**; IMU base 134.400, annua
  **1.424,64**.
- **C) Minimo del registro.** P = 80.000; R = 300; prima casa;
  privato. Base 34.650; registro 2% = 693, sotto il minimo, quindi
  1.000; TaxesTotal **1.100**; notaio 2.000–3.500; totale stimato
  **83.100–84.600**; IMU: riga a zero.
- **D) Prima casa da impresa, confine di scaglione.** P = 300.000;
  R = 900; prima casa; impresa con IVA. IVA 4% = 12.000; fisse
  600; TaxesTotal **12.600**; notaio nello scaglione fino a
  300.000, 2.500–4.500; totale stimato **315.100–317.100**; IMU:
  riga a zero. Il caso verifica che 300.000 esatti cadono nello
  scaglione «fino a 300.000» e non nel successivo.
- **E) Seconda casa da impresa.** P = 400.000; R = 1.000; seconda
  casa; impresa con IVA. IVA 10% = 40.000; fisse 600; TaxesTotal
  **40.600**; notaio 3.500–6.000; totale stimato
  **444.100–446.600**; IMU base 168.000, annua **1.780,80**.
- **F) Seconda casa da privato, rendita piccola.** P = 180.000;
  R = 500; seconda casa; privato. Base 63.000; registro 9% =
  5.670; TaxesTotal **5.770**; notaio 2.500–4.500; totale stimato
  **188.270–190.270**; IMU base 84.000, annua **890,40**.
- **G) Arrotondamento del registro all'euro (riscontro S1).**
  P = 200.000; R = 777; prima casa; privato. Base 89.743,50;
  registro grezzo 1.794,87, arrotondato all'euro **1.795**;
  TaxesTotal **1.895**; notaio 2.500–4.500; totale stimato
  **204.395–206.395**; IMU: riga a zero.

Test di confine aggiuntivi richiesti in S2: prezzo o rendita a
zero, vuoti o negativi senza nessun numero in uscita; prezzo a
150.000 e a 500.000 esatti sui confini degli scaglioni notaio;
regime IVA con rendita qualsiasi, a prova che la rendita non
muove le imposte al rogito; prima casa da impresa e da privato a
parità di input, a prova che i due regimi non si mescolano.

## 6. Testi fissi — in inglese, non modificare senza OK di Marco

Aiuto sotto il campo della rendita, sempre visibile:

> The rendita catastale is the official cadastral income of the
> home. It is not the rent and not the price, and it rarely appears
> in listings — but in Italy it decides most of your purchase
> taxes. You can find it on the home's cadastral record (visura
> catastale), on the previous purchase deed, or by asking the
> seller or the agency for it.

Avvertenza prima casa, visibile quando l'utente dichiara «sì»:

> First-home benefits have conditions — including, for buyers
> moving from abroad, transferring your residence to Italy within
> 18 months of the deed, and not owning another home bought with
> the same benefits. This page applies the rates to the answer you
> gave; your notary confirms that you qualify.

Spiegazione del prezzo-valore, sopra la tabella nel regime di
registro:

> Buying from a private seller, Italy lets you pay the
> registration tax on the cadastral value — usually well below
> the price — instead of on the price itself. That is why the tax
> below is smaller than the percentage of the price you may have
> expected.

Riga della provvigione, sotto la tabella, senza importi:

> Agency fee: terms agreed in advance, together and in writing.
> It is not included in the totals above because it is set case by
> case before any commitment.

Limiti, per intero sopra le azioni di contatto:

> This page gives an estimate on the figures you entered, for a
> home in the municipality of Vicenza bought by an individual. It
> is not a tax calculation for your case. It does not cover luxury
> homes (cadastral categories A/1, A/8 and A/9), non-residential
> property, land, or outbuildings bought separately. It does not
> include mortgage costs or the substitute tax on a loan, bank
> charges, insurance, utility connections, moving or furnishing
> costs, renovation, the annual TARI waste tax or ordinary
> condominium charges, and it says nothing about taxes in your
> home country. Notary fees in Italy are freely set: the range
> shown is an estimate, and your notary (notaio) gives the exact
> taxes and fees on your deed before you sign.

Fonti, in forma breve sotto i limiti:

> Rates and rules checked against official Italian sources; the
> IMU rate is the Municipality of Vicenza rate for 2026. Sources
> and check date are listed in the project file and are rechecked
> before publication.

Chiamata all'azione, una sola: contatto con l'agenzia per parlare
del caso concreto e, dove pertinente, «private valuation». Mai
«free valuation». Divieti di tono: mai urgenza, mai superlativi,
mai presentare la stima come un conteggio definitivo o un
risparmio garantito.

## 7. Interfaccia e accessibilità

Vale il DESIGN-COMUNE.md v2 senza eccezioni, con le regole dei
Progetti 6, 7, 8 e 11: icone solo SVG inline, `cursor-pointer`,
contrasto almeno 4,5:1 (accento #32D296 come testo solo sul
pannello scuro; sul foglio bianco il colore attivo è il primario
#0F766E), focus visibili, `prefers-reduced-motion`, responsive a
375, 768, 1024 e 1440 pixel, errori testuali accanto al campo,
controlli veri da tastiera con etichetta associata, axe a zero
violazioni e checklist compilata allegata alla S3.
Titolo della pagina: «Buying in Vicenza: the true total cost».
Sottotitolo: «From the listing price to what you really pay — tax,
notary and annual charges, line by line».
Riepilogo stampabile con data, input, ipotesi, risultati con la
tabella delle voci, avvertenze e limiti per intero e contatti
dell'agenzia.

## 8. Struttura e soste

Struttura come negli altri progetti: `FONTI.md`; `NOTAIO.md`;
`src/dati.js`; `src/calcolo.js`; `src/pagina.html`; `build.mjs`;
test in Node; `README.md`; `PIANO-CREDITI.md`.

- **S1 Dati (STOP)**: FONTI.md con le verifiche dei §§ 3.2, 3.4 e
  3.5 e NOTAIO.md con la proposta motivata delle fasce definitive
  del § 3.3; nessun calcolo e nessuna interfaccia. Stop per il
  riscontro di Muse e l'OK di Marco sulle fasce notaio.
- **S2 Motore (STOP)**: motore del § 4 e casi A–G più i test di
  confine del § 5 in CASI-S2.md, con i passaggi in chiaro. Stop
  per il ricalcolo di Muse.
- **S3 Interfaccia (STOP prima della pubblicazione)**: pagina
  completa secondo i §§ 2, 6 e 7, controlli alle quattro
  larghezze, iframe `embedded`, stampa, checklist e axe a zero.
- **S4 Pubblicazione (solo dopo OK esplicito di Marco)**:
  repository con nome confermato, commit, indirizzo GitHack con
  hash completo verificato da Muse dal vivo, voci nel Registro
  URL e nel Registro di manutenzione (cadenze: IMU di Vicenza a
  ogni delibera annuale; aliquote e misure fisse a ogni modifica
  normativa). La pagina del sito con l'iframe segue la procedura
  sito di Marco e non è lavoro della CLI.

## 9. Regole permanenti

- Nessun dato inventato: ogni numero o ha una fonte in FONTI.md o
  è un'ipotesi dichiarata come stima in questa specifica, o non
  entra. Le fasce notaio sono l'unica stima ammessa, nei termini
  del § 3.3.
- Lessico: «private valuation», mai «free valuation». Nessun
  importo di provvigione formalizzato in modo rigido in pagina:
  solo la formula del § 6.
- Nessun dato personale richiesto, raccolto, salvato o inviato
  dal calcolatore; il calcolo è interamente nel browser.
- Nessuna pubblicazione, spesa o invio senza OK di Marco. Le
  soste sono fermate vere: la CLI consegna e aspetta il riscontro
  di Muse e l'OK di Marco.
- A ogni consegna, la CLI dichiara: sosta raggiunta, file
  prodotti, esito dei test, crediti consumati e punti aperti. Un
  punto aperto che cambia il motore si segnala in testa alla
  consegna, non in nota.
