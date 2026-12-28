# FONTI — Progetto 12 «Buying in Vicenza: the true total cost»

Sosta S1, verifica del 28 dicembre 2026 (CLI Perplexity). Solo dati: nessun calcolo, nessuna interfaccia.
Legenda: **[F]** fatto verificato alla fonte primaria · **[I]** ipotesi o lettura da confermare · **[P]** proposta.

## Punti aperti in testa (da decidere prima della S2)

1. **Venditore impresa ≠ sempre IVA (cambia il motore).** L'Agenzia delle Entrate scrive che, se il venditore è un'impresa, «la regola generale è che la cessione è esente da Iva» e si pagano registro proporzionale (9% o 2%) e ipocatastali da 50 euro; l'IVA si applica solo alle cessioni dell'impresa costruttrice o di ripristino entro 5 anni dalla fine dei lavori, o dopo i 5 anni per opzione del venditore ([Agenzia Entrate, acquisto casa: le imposte](https://www.agenziaentrate.gov.it/portale/acquisto-di-una-casa-le-imposte)). Il § 3.2 della SPEC fa coincidere «Company or developer» con il regime IVA: per un'impresa che vende in esenzione (per esempio una società immobiliare che rivende un usato) il motore darebbe IVA dove la legge chiede registro. **[P]** Non serve un quinto input: basta ridefinire la seconda opzione, per esempio «Builder or developer, sale with VAT (new or recently renovated home)», e dichiarare nei limiti che un'impresa che vende senza IVA rientra nel calcolo «private seller». Decisione di Muse e Marco; il motore non si costruisce prima.
2. **Termine per la residenza: da 18 mesi a 2 anni (cambia un testo fisso del § 6, non il motore).** La legge di bilancio 2027, commi 158–159, porta da diciotto mesi a due anni il termine per trasferire la residenza nel comune dell'immobile e allunga a due anni i termini di riacquisto, con effetto anche sugli acquisti già fatti i cui termini non siano scaduti ([Dossier Camera, sintesi legge di bilancio 2027, 23/12/2026](https://documenti.camera.it/leg19/dossier/testi/ID0016i.htm); [Senato, resoconto 5ª Commissione 23/12/2026](https://www.parlamento.it/show-doc?tipodoc=SommComm&leg=19&id=1533426&part=doc_dc-sedetit_isr-ddlbl_2132bdpdsplaf2027ebppit20272029s-intervento_calandrini)). Stato al 28/12/2026: approvata dalla Camera il 22 dicembre, voto finale del Senato atteso il 29 dicembre ([Montecitorio7 n. 187](https://comunicazione.camera.it/montecitorio7/19-187); [PMI.it, calendario](https://www.pmi.it/impresa/normativa/281376/legge-di-bilancio-iter-calendario.html)). **[F]** non ancora legge. **[P]** All'approvazione definitiva e pubblicazione in Gazzetta, l'avvertenza prima casa diventa «within two years of the deed»: la modifica tocca un testo fisso e richiede l'OK di Marco. Ricontrollo obbligatorio in S3.
3. **IMU: la pagina andrà in linea nel 2027 (dato da aggiornare, non regola).** La delibera 2026 è confermata (§ 3), ma il Consiglio comunale ha approvato il 22–23 dicembre 2026 il bilancio 2027-2029 confermando le agevolazioni IMU e dichiarando invariata la pressione tributaria ([Comune di Vicenza, comunicato del 23/12/2026](https://www.comune.vicenza.it/Novita/Comunicati/Con-una-sola-seduta-fiume-la-maggioranza-approva-compatta-il-bilancio-previsionale)). La delibera IMU 2027 e il prospetto MEF 2027 non risultano ancora pubblicati sulle pagine consultate. **[I]** Aliquota ordinaria probabilmente invariata all'1,06%, ma non è un dato verificato. **[P]** In S4, prima della pubblicazione, cercare il prospetto IMU 2027 sul portale del federalismo fiscale; se pubblicato, citare quello e scrivere «2027» nella frase delle fonti.
4. **Arrotondamento del registro (impatto minimo, da decidere).** Il nuovo testo unico del registro prevede che l'imposta sia liquidata «con arrotondamento all'unità di euro per difetto se la frazione è inferiore a 50 centesimi e per eccesso se non inferiore» ([GU, D.Lgs. 123/2025](https://www.gazzettaufficiale.it/eli/gu/2025/08/12/186/so/29/sg/pdf)). La SPEC arrotonda al centesimo. Nei casi A–F il registro è sempre intero, quindi nessun caso cambia. **[P]** Arrotondare all'euro la sola riga del registro; decisione di Muse.

Nessuno dei quattro punti smentisce le regole già verificate (aliquote, minimo, misure fisse, moltiplicatori, aliquota IMU 2026).

## 1. Registro fisso da 200 euro nel regime IVA (§ 3.2) — CONFERMATO

**[F]** Acquisto da impresa con vendita soggetta a IVA: IVA 4% (prima casa) o 10% (altri casi; 22% per A/1, A/8, A/9), più **imposta di registro fissa 200 euro**, ipotecaria fissa 200 euro, catastale fissa 200 euro.

- [Agenzia Entrate, «L'acquisto di una casa: le imposte»](https://www.agenziaentrate.gov.it/portale/acquisto-di-una-casa-le-imposte): tabella «Impresa (con vendita soggetta a Iva): IVA 10%, Registro 200 euro, Ipotecaria 200 euro, Catastale 200 euro».
- [Agenzia Entrate, «L'acquisto con i benefici prima casa»](https://www.agenziaentrate.gov.it/portale/l-acquisto-con-i-benefici-prima-casa): «Iva ridotta al 4%; imposta di registro fissa di 200 euro; imposta ipotecaria fissa di 200 euro; imposta catastale fissa di 200 euro».
- [Agenzia Entrate, scheda «Alternatività tra Iva e registro»](https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposta-di-registro/acquisto-immobili-altern-tra-iva-e-registro): il principio è nell'art. 40 del testo unico del registro; con IVA «l'imposta di registro fissa di 200 euro».
- Norma dal 1° gennaio 2027, D.Lgs. 1° agosto 2025 n. 123 ([Normattiva, testo vigente al 02/01/2027](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2025-08-01;123:3~art1!vig=2027-01-02)): tariffa allegato 1, parte I, art. 12 «atti di ogni specie per i quali è prevista l'applicazione dell'imposta in misura fissa: euro 200,00»; allegato 2, art. 1, nota: l'imposta ipotecaria «si applica nella misura fissa di euro 200,00 per i trasferimenti soggetti all'imposta sul valore aggiunto».

Esito: il completamento di Muse è corretto. Totale fisso nel regime IVA: 600 euro.

## 2. Delibera IMU Vicenza 2026 (§ 3.4) — CONFERMATA, nessuna delibera 2026 più recente

**[F]** Delibera del Consiglio comunale n. 135 del 22/12/2025, «Approvazione prospetto aliquote IMU 2026», in vigore dal 1° gennaio 2026 ([testo della delibera](https://servizi2.comune.vicenza.it/docalbo/delibera-407345.pdf)); esecutiva l'08/02/2026 ([attestazione di esecutività](https://servizi2.comune.vicenza.it/docalbo/d407345-407351-DIGITALE_-_esecutivita_apr_2024.pdf)).
**[F]** Prospetto MEF ID 12892, anno 2026: «Altri fabbricati (fabbricati diversi dall'abitazione principale e dai fabbricati appartenenti al gruppo catastale D): 1,06%»; abitazione principale A/1, A/8, A/9: 0,48% ([prospetto MEF](https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/nuova_imu/download_lib.php?key=0900f23080ae3d62&nome=12892_DIMUNIC-20vi26l840d.pdf)).
**[F]** La pagina comunale «Delibera Aliquote IMU» elenca per il 2026 solo la D. 135 del 22/12/2025 ([Comune di Vicenza](https://www.comune.vicenza.it/Amministrazione/Documenti-e-dati/Documenti-tecnici-di-supporto/Delibera-Aliquote-IMU)); la [Guida IMU 2026 del Comune](https://www.comune.vicenza.it/ocmultibinary/download/5689/114755/c/e50e6adc814c82bc4c1ad3031c1205e4.pdf) riporta l'aliquota ordinaria all'1,06%.

Esito: nessuna delibera 2026 successiva alla n. 135. Per il 2027 vedi punto aperto 3.

Note per la pagina, senza effetto sul motore:
- **[F]** Base IMU per le abitazioni: rendita × 1,05 × 160 (regola del § 3.4, già verificata nel Progetto 2).
- **[F]** A Vicenza le abitazioni principali di lusso pagano lo 0,48% con detrazione di 200 euro (prospetto MEF): conferma la clausola lusso del § 3.4.

## 3. Aggiornamenti normativi dopo il 27 dicembre 2026 (§ 3.5)

| Regola | Esito | Fonte |
|---|---|---|
| Registro 9% / 2%, minimo 1.000 euro, ipocatastali 50 + 50 | **[F]** Invariati nel nuovo testo unico: tariffa parte I art. 1 commi 1–3 | [GU, D.Lgs. 123/2025](https://www.gazzettaufficiale.it/eli/gu/2025/08/12/186/so/29/sg/pdf); [Dossier Senato n. 451](https://www.senato.it/leg/19/BGT/Testi/Dossier/01533387.akn) |
| Misure fisse IVA 200 + 200 + 200 | **[F]** Invariate (sezione 1) | come sopra |
| IVA 4% / 10% / 22% | **[F]** Invariate; nessuna modifica nella legge di bilancio 2027 consultata | [Agenzia Entrate](https://www.agenziaentrate.gov.it/portale/acquisto-di-una-casa-le-imposte); [Dossier Camera](https://documenti.camera.it/leg19/dossier/testi/ID0016i.htm) |
| Prezzo-valore, rendita × 1,05 × 110 / 120 | **[F]** Invariato; l'Agenzia lo riporta nella guida aggiornata | [Agenzia Entrate](https://www.agenziaentrate.gov.it/portale/acquisto-di-una-casa-le-imposte) |
| Requisiti prima casa | **[I]** Cambio in corso: residenza entro 2 anni anziché 18 mesi (punto aperto 2) | [Dossier Camera](https://documenti.camera.it/leg19/dossier/testi/ID0016i.htm) |
| Riferimenti normativi | **[F]** Dal 1° gennaio 2027 il DPR 131/1986 è sostituito dal D.Lgs. 123/2025; la nota II-bis diventa nota I della tariffa. Cambiano i numeri degli articoli, non gli importi | [Brocardi, 27/12/2026](https://www9.brocardi.it/notizie-giuridiche/bonus-prima-casa-arrivo-anni-tempo-spostare-residenza-ricomprare-casa/7694.html); [Normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2025-08-01;123:3~art1!vig=2027-01-02) |
| Moltiplicatore IMU 160 e aliquota Vicenza | **[F]** 2026 invariata; 2027 in attesa di prospetto (punto aperto 3) | sezione 2 |

Le voci «dimezzamento del registro e ipocatastali a 200 euro» che compaiono nel dossier della legge di bilancio 2027 riguardano misure di settore e non gli acquisti di abitazioni da parte di persone fisiche; non toccano i §§ 3.1–3.4. **[I]** Da riconfermare sul testo definitivo pubblicato in Gazzetta.

## 4. Testo breve per la pagina (bozza, in inglese, da approvare)

Il testo fisso del § 6 resta valido. Quando si chiudono i punti aperti 2 e 3, l'anno «2026» e le fonti si aggiornano in S4, con data di verifica.

## Fonti secondarie consultate e non usate come base

Portali privati e calcolatori (comlex.it, aliquota.it, particella.app) concordano sull'1,06%: utili solo come conferma.
