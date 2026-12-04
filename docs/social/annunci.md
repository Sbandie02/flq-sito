# Testi degli annunci Instagram (giro 1)

Limiti Meta: testo principale 125 caratteri visibili, titolo 40, descrizione 30. I conteggi sono verificati con `node docs/social/conta.mjs`.
Fonti dei fatti usati: sito firstluxuryqueen.com (certificato di autenticità, spedizione express 24/48 ore, reso garantito), profilo Instagram (Varese, dirette eBay alle 19:30). Mancano recensioni e annunci già provati: questi testi sono un punto di partenza, il giro 2 si scrive sul materiale di `inputs/`.

Da far confermare a Aqeel e Jessica prima di usarli: orario della diretta, condizioni del reso (giorni, chi paga la spedizione), nome del servizio di certificazione.

---

## Angolo A — La diretta dell'evento (campagna «Evento eBay»)
Motivo: chi ama il lusso usato vuole vedere i pezzi dal vivo prima che vadano via.

- T1: Stasera alle 19:30 siamo in diretta su eBay. Borse e accessori di lusso usati e certificati, mostrati uno per uno.
- T2: Una diretta per guardare da vicino ogni pezzo: cuciture, interni, dettagli. Stasera alle 19:30 su eBay.
- Titolo: In diretta stasera alle 19:30
- Titolo: I pezzi dell'evento, uno per uno
- Descrizione: Usato e certificato
- Pulsante: Scopri di più

Ipotesi: T2 (i dettagli) batte T1 (l'annuncio) sul costo per clic verso eBay, nel pubblico dei follower, di almeno il 15%.

## Angolo B — La fiducia (campagne eBay e sito)
Motivo: il timore principale nel lusso usato è il falso.

- T1: Ogni pezzo arriva con il certificato di autenticità. Lusso usato, controllato prima di essere messo in vendita.
- T2: Comprate lusso usato con il certificato di autenticità, la spedizione express e il reso garantito.
- Titolo: Certificato di autenticità incluso
- Titolo: Lusso usato, controllato pezzo per pezzo
- Descrizione: Reso garantito
- Pulsante: Acquista ora

Ipotesi: nel pubblico freddo (Varese, Milano, Como) l'angolo B ha un CTR più alto dell'angolo A.

## Angolo C — Il negozio vicino (pubblico Varese, Milano, Como)
Motivo: comprare da persone vere, a pochi chilometri, rassicura più di un sito sconosciuto.

- T1: Siamo a Varese e selezioniamo borse e accessori di lusso usati. Ogni pezzo con certificato di autenticità.
- Titolo: Lusso usato, da Varese
- Descrizione: Spedizione express 24/48 ore
- Pulsante: Acquista ora

Ipotesi: con lo stesso budget, l'angolo C ha un CTR più alto nel raggio di 40 km da Varese che a Milano.

## Angolo D — Rivedi il pezzo (campagna dinamica sul sito)
Motivo: chi ha guardato una borsa ci sta ancora pensando. Il pezzo esatto lo mostra il catalogo.

- T1: Il pezzo che avete guardato è ancora disponibile. Usato, certificato, con spedizione express.
- T2: Ci state ancora pensando? Ogni pezzo è unico: quando viene venduto non torna.
- Titolo: {{product.name}}
- Descrizione: Certificato di autenticità
- Pulsante: Acquista ora

Nota: T2 è vero (pezzi unici di seconda mano), non è una scarsità inventata. «Ancora disponibile» lo garantisce il catalogo, che toglie da solo i pezzi venduti.

---

## Prima della pubblicazione
- Grafiche senza loghi dei marchi in primo piano; la foto del pezzo può mostrare il pezzo com'è.
- Marchio nel testo solo per descrivere il pezzo usato (il titolo del catalogo); mai «rivenditore ufficiale» o simili.
- Rilettura con la skill `copy-editing` e approvazione dei titolari.
