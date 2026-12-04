# Rilettura dei testi (copy-editing e brand-review)

4/12/2026. Testi riletti: `annunci.md` (giro 2, 7 angoli) e le 12 didascalie di `contenuti-30-giorni.md`. Criteri: regole di `CLAUDE.md`, voce di `.agents/product-marketing.md`, limiti Meta, segnali di testo «generato» della skill `ad-creative`.

## Esito
- Limiti Meta: `node docs/social/conta.mjs` esce 0, tutti i testi nei limiti.
- Voce: del voi ovunque, frasi brevi, «usato» e «certificato» in ogni annuncio. Nessun «rivenditore ufficiale», nessun logo.
- Nessuna scadenza o scarsità inventata. «Ogni pezzo è unico» (D-T2) è un fatto: i pezzi di seconda mano non si riordinano.
- Nessun prezzo barrato nei testi.
- Segnali di testo generato: nessun «non è X, è Y», nessuna lista di negazioni, nessun trattino lungo nei testi degli annunci.

## Correzioni fatte
1. **«Reso garantito» tolto dalla descrizione dell'angolo B.** Il diritto di recesso di 14 giorni per gli acquisti online è previsto dalla legge (art. 52 Codice del Consumo). Presentare un diritto di legge come caratteristica dell'offerta è una pratica ingannevole (art. 23, comma 1, lettera l, Codice del Consumo). «Reso garantito» si può usare solo se FLQ offre qualcosa in più della legge (più giorni, spedizione del reso pagata): Da chiedere a FLQ. Il sito oggi dice «reso garantito»: stessa verifica.
2. **«Che in negozio non trovate più» → «difficili da trovare in negozio»** (F-T1 e didascalia P4): la prima è una promessa assoluta che non possiamo dimostrare per ogni modello (art. 21 Codice del Consumo).
3. **P11**: «Non solo i soliti nomi» riscritto in «Quattro marchi che vedete meno sul nostro profilo» (era una costruzione «non X, ma Y»).
4. **Angolo E**: il conteggio delle borse sotto i 1.000 € corretto a 27 dopo la verifica sul catalogo.

## Da confermare con Aqeel e Jessica (i testi restano in bozza finché non arriva il sì)
| Testo | Cosa dice | Cosa serve |
|---|---|---|
| A-T1, A-T2, A-T3, P9 | Dirette alle 19:30 | Orario fisso delle dirette |
| A-T3 | In diretta mostriamo il certificato | Che lo facciano davvero |
| B-T2 | Il certificato si vede nelle foto del pezzo | Che sia nelle foto di ogni scheda; altrimenti si toglie «nelle foto del pezzo» |
| C-T2, titolo C | Nomi «Aqeel e Jessica», «scegliamo a mano» | Consenso a usare i nomi; che la selezione sia loro |
| F-T1, P4 | «Edizione limitata» | Che i nomi del catalogo siano corretti |
| G-T2 | Spedizione 24/48 ore a Natale | Ultimo giorno utile per ordinare; nessuna data promessa senza conferma |
| P2 | I passaggi del controllo | Come controllano davvero un pezzo e con quale servizio |
| P5, P10 | «Venite a vederla» | Se si può vedere su appuntamento a Varese |

## Rischio di revisione di Meta
Gli annunci che nominano marchi di lusso nel testo vengono a volte bloccati in automatico dalla regola sulle contraffazioni, anche quando il venditore vende usato vero. Per questo ogni angolo ha almeno una variante senza marchi (A, B, C, D-T1, G-T2). Se un annuncio viene rifiutato: si chiede la revisione allegando il certificato del pezzo, e intanto gira la variante senza marchi.

## Consigli per il giro 3
- Servono parole vere dei clienti: recensioni, domande nei commenti e nei DM (`inputs/`). Oggi nessun testo cita un cliente, ed è il punto più debole del giro 2.
- Dopo i primi due eventi, tenere l'angolo con il costo per clic più basso e riscrivere solo l'altro.
