# Misura: pixel, numeri del lunedì e resoconto di gennaio

Preparato il 4/12/2026. Strumenti: Meta Events Manager (Test Events), Gestione inserzioni, Insight di Instagram, report eBay del venditore, Shopify Analytics.

## 1. Il pixel della PR #19, riletto

Cosa fa il codice oggi (`index.html`, sezione «META PIXEL CON CONSENSO»):
- `META_PIXEL_ID` è vuoto: **il pixel è spento** e il banner mostra solo «cookie tecnici». Si accende scrivendo l'ID del pixel (non è un segreto: è visibile in ogni pagina che usa il pixel).
- Con l'ID: banner con «Accetta», «Rifiuta» e la X; «Rifiuta» e la X hanno lo stesso effetto. Senza «Accetta» lo script di Meta non viene caricato. Scelta ricordata 6 mesi, modificabile da «Preferenze cookie» (provvedimento del Garante del 10/06/2021).
- Eventi dal sito: `PageView` (all'accettazione), `ViewContent` (scheda prodotto), `AddToCart`, `InitiateCheckout`. `content_ids` nel formato `shopify_IT_<id prodotto>_<id variante>`.
- `Purchase` non parte dal sito: lo manda il canale «Facebook e Instagram» di Shopify dal checkout.

Punti da sistemare o verificare (nessuno blocca la verifica, ma vanno chiusi prima di «Rivedi il pezzo»):
1. **Consenso nel checkout.** Il consenso dato sul nostro banner resta nel sito (localStorage) e Shopify non lo conosce. Il `Purchase` del canale Shopify parte nel checkout di Shopify: lì serve il banner cookie di Shopify (Impostazioni → Privacy dei clienti → Banner dei cookie, attivo per l'UE), altrimenti il pixel del checkout può partire senza consenso. Da verificare con l'accesso a Shopify.
2. **ID del catalogo.** Il formato `shopify_IT_…` è un'ipotesi: va confrontato con «ID contenuto» in Commerce Manager. Se è diverso, gli annunci dinamici non sanno quale pezzo mostrare (si cambia `META_ID_CATALOGO`, una riga).
3. **PageView nelle pagine successive.** Il sito è a pagina unica: `PageView` parte una volta sola, non a ogni cambio di pagina. Per «Rivedi il pezzo» basta `ViewContent`; se servisse il pubblico «chi ha visto la pagina X», va aggiunto il `PageView` in `nav()`. Proposta per una PR successiva.
4. **Revoca del consenso.** Alla revoca la pagina si ricarica e il pixel non riparte, ma il cookie `_fbp` già scritto resta fino alla scadenza. Proposta: cancellarlo alla revoca. Piccola modifica, PR successiva.

## 2. Verifica in Test Events dopo l'accensione (Federico, 20 minuti)

Prima: ID del pixel scritto in `META_PIXEL_ID` su un ramo, anteprima di Cloudflare Pages del ramo (non `main`).

1. Events Manager → il pixel di FLQ → **Test Events** → incollare l'URL dell'anteprima → «Apri sito».
2. **Senza consenso**: si apre il sito, si preme «Rifiuta». In Test Events **non deve arrivare nulla**. Strumenti del browser → Rete: nessuna richiesta a `connect.facebook.net` né a `facebook.com/tr`. Se arriva qualcosa, ci si ferma.
3. **X del banner**: stessa prova con la X. Stesso risultato.
4. **Con consenso**: «Preferenze cookie» → «Accetta». Deve arrivare `PageView`.
5. Aprire una scheda prodotto: `ViewContent` con `content_ids` = `["shopify_IT_…"]`, `value` uguale al prezzo, `currency` EUR.
6. «Aggiungi al carrello»: `AddToCart` con lo stesso `content_ids`.
7. Dal carrello, «Vai al pagamento»: `InitiateCheckout` con `num_items` e `value` del carrello. Non completare l'acquisto.
8. Commerce Manager → Catalogo → **Diagnostica** / «Corrispondenza eventi»: gli `content_ids` ricevuti devono corrispondere ad articoli del catalogo. Percentuale attesa: vicina al 100% per i pezzi visti nella prova.
9. **Revoca**: «Preferenze cookie» → «Rifiuta». La pagina si ricarica; nuova scheda prodotto: in Test Events non arriva più nulla.
10. **Checkout Shopify** (punto 1 sopra): verificare che il banner di Shopify compaia nel checkout e che, rifiutando, non arrivino eventi dal dominio del checkout.
11. Annotare data, esito di ogni passo e screenshot in `docs/social/inputs/verifica-pixel.md`. Solo con tutti i passi «ok» si passa `META_PIXEL_ID` in `main` (merge di Federico).

## 3. Cosa si guarda ogni lunedì (15 minuti)

Tabella da compilare in `docs/social/inputs/numeri-settimana.md`, una riga a settimana:

| Settimana | Spesa | Impressioni | CTR | CPC | Clic verso eBay | Visite al sito da annunci | Aggiunte al carrello | Vendite attribuite | Follower nuovi | Note |
|---|---|---|---|---|---|---|---|---|---|---|

- Da Gestione inserzioni: spesa, impressioni, CTR, CPC, frequenza per annuncio.
- Da Instagram Insight: follower nuovi, copertura dei post gratuiti, salvataggi, condivisioni, risposte alle Storie.
- Da Shopify: sessioni, aggiunte al carrello, ordini, e quali pezzi sono stati venduti (si tolgono dai contenuti programmati).
- Decisione della settimana, una sola: tenere, cambiare grafica, cambiare testo, spegnere (regole in `piano-prima-campagna.md`).

## 4. Il confronto tra eventi (l'unica misura onesta per eBay)

Meta vede il clic verso eBay, non la vendita. Per capire se gli annunci servono si confrontano gli eventi:

| Evento | Data | Con annunci? | Spesa | Clic verso eBay | Spettatori della diretta (massimo) | Pezzi venduti | Incasso | Follower nuovi (3 giorni) |
|---|---|---|---|---|---|---|---|---|
| Ultimo evento prima del lancio | Da chiedere a FLQ | No | 0 | — | | | | |
| Evento 1 | | Sì | 15 € | | | | | |
| Evento 3 | | No | 0 | | | | | |
| … | | | | | | | | |

Regole del confronto:
- Stesso giorno della settimana e stessa ora, numero di pezzi simile. Se un evento ha pezzi molto più forti, si annota.
- Spettatori, pezzi venduti e incasso li fornisce FLQ dal riepilogo della diretta e dal report venditore eBay (Da chiedere a FLQ: chi li manda e quando).
- Con 2 eventi con annunci e 2 senza si può dire «sembra che…»; non prima. Con budget così piccoli una differenza del 10–20% può essere caso.
- Se si vuole un indizio in più: un link eBay diverso nell'annuncio e nella bio, e contare nel report del negozio eBay le visite per fonte, se il report lo permette (da verificare).

## 5. Il resoconto di fine gennaio (venerdì 29/1/2027)

Una pagina per Aqeel e Jessica, con:
1. Quanto si è speso, mese per mese, rispetto al tetto.
2. Eventi con e senza annunci: la tabella del punto 4 e cosa se ne può dire, con i limiti.
3. «Rivedi il pezzo»: visite, aggiunte al carrello, vendite attribuite, costo per vendita (con l'avvertenza che la campagna è rimasta in apprendimento).
4. Instagram: follower all'inizio (1.874 il 3/12/2026) e alla fine, i 3 post migliori e perché.
5. Quale angolo di testo ha funzionato meglio, e il giro 3 dei testi.
6. Proposta per febbraio: budget, cosa tenere, cosa spegnere, e la gestione a 99 €/mese da decidere.
Numeri solo dagli strumenti sopra; dove un dato manca si scrive che manca.
