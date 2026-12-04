# Testi degli annunci Instagram (giro 2)

Preparato il 4/12/2026 sul giro 1 del 3/12, con i dati del catalogo e la ricerca (`ricerca.md`). Limiti Meta: testo principale 125 caratteri visibili, titolo 40, descrizione 30. Verifica: `node docs/social/conta.mjs` (deve uscire 0).

Ogni testo ha la sua **fonte** tra parentesi quadre. Fonti usate:
- [sito] firstluxuryqueen.com: certificato di autenticità, spedizione express 24/48 ore, reso garantito.
- [IG] profilo @firstluxuryqueen: Varese, dirette eBay alle 19:30, «trust seller by ENTRUPY».
- [catalogo] Shopify, 4/12/2026: 106 pezzi, 62 tra 700 e 1.999 €, 46 nuovi a novembre, nomi dei modelli.
- [ricerca] `ricerca.md`: il timore del falso, le dirette che i concorrenti non fanno.
Mancano ancora recensioni e commenti veri (`inputs/`): nessun testo cita un cliente.

Da far confermare a Aqeel e Jessica prima di usarli: orario della diretta (19:30), condizioni del reso (giorni, chi paga la spedizione), nome del servizio di certificazione (Entrupy per tutti i pezzi?), nomi «Aqeel e Jessica» negli annunci.

---

## Angolo A — La diretta dell'evento (campagna «Evento eBay»)
Motivo: le dirette sono ciò che i concorrenti non fanno [ricerca]; chi ama il lusso usato vuole vedere i pezzi da vicino.

- T1: Stasera alle 19:30 siamo in diretta su eBay. Borse e accessori di lusso usati e certificati, mostrati uno per uno.
  [IG: orario delle dirette · sito: certificato]
- T2: Una diretta per guardare da vicino ogni pezzo: cuciture, interni, dettagli. Stasera alle 19:30 su eBay.
  [IG: orario]
- T3: Domande sul pezzo? Fatele in diretta. Stasera alle 19:30 su eBay vi mostriamo interni, angoli e certificato.
  [IG: orario · sito: certificato]
- Titolo: In diretta stasera alle 19:30
- Titolo: Fate le vostre domande in diretta
- Descrizione: Usato e certificato
- Pulsante: Scopri di più

Ipotesi: T3 (domande in diretta) ha un CTR verso eBay più alto di T1 di almeno il 15% nel pubblico dei follower, a parità di grafica. Se perde, il pubblico vuole l'annuncio dell'evento, non l'invito a partecipare.

## Angolo B — Il certificato mostrato (campagne eBay e sito)
Motivo: il timore principale nel lusso usato è il falso [ricerca]. Il certificato lo dichiarano anche gli altri: noi lo facciamo vedere.

- T1: Ogni pezzo arriva con il certificato di autenticità. Lusso usato, controllato prima di essere messo in vendita.
  [sito]
- T2: Il certificato di autenticità lo vedete prima di comprare: nelle foto del pezzo e in diretta.
  [sito: certificato · IG: dirette] Da confermare: il certificato è nelle foto di ogni pezzo?
- Titolo: Certificato di autenticità incluso
- Titolo: Il certificato, prima di comprare
- Descrizione: Controllato pezzo per pezzo
  [sito] «Reso garantito» tolto: vedi `revisione-testi.md`, punto 1.
- Pulsante: Acquista ora

Ipotesi: nel pubblico freddo (40 km da Varese, Como, Milano) B-T2 ha un CTR più alto di B-T1; se perde, basta dire «certificato», mostrarlo non aggiunge.

## Angolo C — Persone vere, a Varese (pubblico Varese, Milano, Como)
Motivo: comprare da persone con un nome e un negozio vicino rassicura più di un sito sconosciuto [IG: Varese]. Le reti di negozi non hanno questo [ricerca].

- T1: Siamo a Varese e selezioniamo borse e accessori di lusso usati. Ogni pezzo con certificato di autenticità.
  [IG · sito]
- T2: Siamo Aqeel e Jessica, da Varese. Scegliamo ogni borsa usata a mano e la certifichiamo prima di venderla.
  [IG: Varese, titolari] Da confermare: nomi negli annunci e «scegliamo a mano».
- Titolo: Lusso usato, da Varese
- Titolo: Scelto da Aqeel e Jessica
- Descrizione: Spedizione express 24/48 ore
- Pulsante: Acquista ora

Ipotesi: con lo stesso budget, C-T2 (i nomi) ha un CTR più alto di C-T1 nel raggio di 40 km da Varese; a Milano la differenza è minore.

## Angolo D — Rivedi il pezzo (campagna dinamica sul sito)
Motivo: chi ha guardato una borsa ci sta ancora pensando. Il pezzo esatto lo mostra il catalogo [catalogo].

- T1: Il pezzo che avete guardato è ancora disponibile. Usato, certificato, con spedizione express.
  [catalogo: toglie i pezzi venduti · sito]
- T2: Ci state ancora pensando? Ogni pezzo è unico: quando viene venduto non torna.
  [catalogo: pezzi unici di seconda mano]
- Titolo: {{product.name}}
- Descrizione: Certificato di autenticità
- Pulsante: Acquista ora

Nota: T2 è vero (pezzi unici), non è scarsità inventata. «Ancora disponibile» vale solo se il catalogo toglie i pezzi venduti e quelli riservati: oggi «Louis Vuitton 14 RISERVATO» è in vendita, va tolto prima di accendere la campagna.
Ipotesi: T2 ha un costo per aggiunta al carrello più basso di T1 tra i visitatori degli ultimi 30 giorni.

## Angolo E — Il primo pezzo importante (pubblico freddo, sito) [nuovo]
Motivo: 62 pezzi su 106 costano tra 700 e 1.999 €, prezzo mediano 990 € [catalogo]. Il cliente tipo compra la prima borsa importante, non un investimento.

- T1: Borse Gucci e Louis Vuitton usate e certificate, molte sotto i 1.000 €. Guardate i nuovi arrivi.
  [catalogo: 46 Gucci, 29 LV; 27 borse sotto i 1.000 €] Il marchio descrive il pezzo usato, non è un logo.
- T2: La vostra prima borsa importante, usata e certificata. Modelli Marmont, Jackie, Neverfull e Speedy.
  [catalogo: nomi dei modelli]
- Titolo: Borse di lusso usate, sotto i 1.000 €
- Titolo: La prima borsa importante
- Descrizione: Certificato di autenticità
- Pulsante: Acquista ora

Ipotesi: E-T1 (il prezzo) ha un costo per clic più basso di B-T1 (il certificato) nel pubblico freddo 25–40 anni. Se perde, il prezzo conta meno della fiducia.

## Angolo F — Edizioni limitate (pubblico freddo, interessi per collezionismo) [nuovo]
Motivo: chi compra usato cerca anche pezzi non più in negozio [ricerca: BCG/Vestiaire 2019, dato vecchio]. In catalogo: Neverfull Yayoi Kusama, Speedy 30, Alma, On the go, Métis Limited edition [catalogo].

- T1: Edizioni limitate, difficili da trovare in negozio: Neverfull Yayoi Kusama, Speedy 30, Alma. Usate e certificate.
  [catalogo] Da verificare con FLQ che i nomi «Limited edition» del catalogo siano corretti.
- Titolo: Edizioni limitate, usate e certificate
- Descrizione: Pezzi unici
- Pulsante: Acquista ora

Ipotesi: F ha un CTR più alto di E tra gli uomini e le donne 30–55 interessati a Louis Vuitton; il valore medio del carrello è più alto (pezzi da 1.690 a 3.200 €).

## Angolo G — Un regalo per le feste (dicembre, follower e pubblico caldo) [nuovo]
Motivo: dicembre. 28 pezzi sotto i 700 € (foulard, cinture, occhiali, piccola pelletteria) [catalogo].

- T1: Un regalo di lusso usato e certificato: foulard, cinture e portacarte da meno di 400 €.
  [catalogo: Carrè Hermès 390 €, Stola GG 360 €, Cintura GG 320 €, Portacarte Gucci 219 €, Portamonete Prada 240 €]
- T2: Per Natale, un pezzo di lusso usato con certificato di autenticità e spedizione express 24/48 ore.
  [sito] Nessuna data di consegna promessa finché FLQ non conferma l'ultimo giorno utile.
- Titolo: Idee regalo, usate e certificate
- Descrizione: Spedizione 24/48 ore
- Pulsante: Acquista ora

Ipotesi: dal 9 al 20/12, G ha un tasso di aggiunta al carrello più alto di E tra i follower; dopo il 20/12 calano entrambi.

---

## Archivio: giro 1 (3/12/2026)
Gli angoli A, B, C e D del giro 1 sono confluiti nel giro 2 (A-T1, A-T2, B-T1, C-T1, D-T1, D-T2 sono gli stessi testi).

## Prima della pubblicazione
- Grafiche senza loghi dei marchi in primo piano; la foto del pezzo può mostrare il pezzo com'è.
- Marchio nel testo solo per descrivere il pezzo usato (il titolo del catalogo); mai «rivenditore ufficiale» o simili.
- Prezzo nell'annuncio solo se è quello del sito il giorno della pubblicazione; nessun barrato finché FLQ non conferma lo storico dei 30 giorni.
- Rapporto di rilettura in `revisione-testi.md`; approvazione dei titolari nella pagina `approvazione/index.html`.
