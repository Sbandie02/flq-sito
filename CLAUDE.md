# First Luxury Queen — istruzioni per Claude

Sito e pannello di First Luxury Queen (lusso usato, Varese). Lavora Federico; clienti: Aqeel e Jessica.

## Il progetto
- `index.html`: sito e pannello in un solo file (vetrina su Shopify Storefront API). Pannello su `/pannello` (`IS_PANNELLO`).
- `functions/`: Cloudflare Pages Functions. `_middleware.js` = accesso al pannello (utente e password, sessione firmata, password personali nel KV `PANNELLO_KV`). `pannello/api/vetrina.js` = scritture su Shopify Admin. `pannello/api/assistente.js` = assistente IA delle festività (`ANTHROPIC_API_KEY`).
- Hosting Cloudflare Pages: `main` = produzione. Ogni modifica: ramo + PR, **il merge lo fa Federico**.
- Segreti solo su Cloudflare, mai nel repository né in chat.

## Regole per i testi pubblicitari e social (valgono sopra ogni skill)
- Italiano, del voi verso i clienti del negozio, tono elegante e caldo, frasi brevi.
- Pezzi sempre «usati» e «certificati». Nessun logo dei marchi come rivenditore ufficiale (standard pubblicitari di Meta).
- Prezzi barrati: il prezzo più basso dei 30 giorni precedenti (art. 17-bis Codice del Consumo). Niente scadenze o scarsità false, niente promesse assolute (artt. 21-23).
- Collaborazioni con creator: segnalate come pubblicità (#adv), linee guida AGCOM sugli influencer.
- Cookie e pixel solo con consenso (linee guida del Garante del 10/06/2021); liste clienti caricate su Meta solo con consenso al marketing (GDPR).
- Nessuna pubblicazione o spesa automatica: ogni annuncio, post e budget si approva prima (Federico, e Jessica/Aqeel per i contenuti).
- Numeri: mai inventati. Stime solo come scenari con le ipotesi e la fonte.

## Contesto di marketing
`.agents/product-marketing.md`: leggilo prima di qualsiasi lavoro di marketing.

## Quale skill usare, e in che ordine
1. **Contesto**: `product-marketing` (aggiorna `.agents/product-marketing.md`).
2. **Strategia**: `marketing:campaign-plan` (piano della campagna) · `small-business:content-strategy` (30 giorni dalle vendite) · `marketing:competitive-brief` / `competitor-profiling` (altri negozi di lusso usato) · `customer-research`.
3. **Pubblicità**: `ads` (budget, pubblici, tenere/spegnere) · `ad-creative` (ganci e varianti) · `offers` e `marketing-psychology` (senza pratiche ingannevoli) · `conversion-tracking` (pixel) · connettore **Meta Ads (Higgsfield)** per campagne e risultati.
4. **Contenuti**: `small-business:social-content-engine` (calendario continuativo) · `social` (formati, Reel, caroselli) · `video` e `image` · `small-business:canva-creator` e **Canva** per le grafiche · **Higgsfield** Ads Studio per i video dalle foto dei pezzi (consuma crediti: solo per gli eventi importanti) · `marketing:content-creation` / `marketing:draft-content` · `copywriting` e `copy-editing` · `marketing:brand-review` prima di approvare.
5. **Eventi e lanci**: `events` (eventi eBay e live) · `launch` · `influencer-marketing`.
6. **Email**: `marketing:email-sequence` (benvenuto, clienti fedeli: solo con consenso).
7. **Risultati**: `small-business:ad-manager` · `marketing:performance-report` · `small-business:marketing-monday` / `growth-pulse` · `attribution` e `analytics`.
8. **Google e IA (GEO)**: `ai-seo` · `marketing:seo-audit` · `small-business:seo-ai-visibility` · `schema`.

9. **Clienti e recensioni**: `small-business:review-reputation` (recensioni Google e Instagram, risposte in bozza) · `small-business:reactivate` (clienti che non comprano da tempo: messaggio solo a chi ha dato il consenso) · `small-business:ticket-deflector` (risposte ai clienti con lo stato dell'ordine Shopify; rimborsi solo con approvazione esplicita).
10. **Grafica e documenti**: `small-business:brand-style` (marchio FLQ fissato una volta per tutti i documenti) · `anthropic-skills:canvas-design` (locandine e grafiche statiche) · `anthropic-skills:pdf`, `docx`, `xlsx`, `pptx` (proposte A4, report, fogli dei numeri, presentazioni).
11. **Il lavoro di Federico verso FLQ**: `small-business:proposal-builder` (proposte e preventivi) · `small-business:contract-review` (contratto di servizio e nomina GDPR art. 28: segnala i rischi, non sostituisce un avvocato) · `small-business:invoice-chase` (solleciti delle fatture) · `small-business:monday-brief` e `report-builder` (punto della settimana).
12. **Costruire**: `anthropic-skills:skill-creator` (nuove skill come `flq-settimana-social`) · `anthropic-skills:webapp-testing` (provare il pannello con Playwright) · `anthropic-skills:mcp-builder` (collegare un'app con API).

Non servono a FLQ: lead-finder, grow-pipeline, speed-to-lead, lead-triage, outreach-composer, grant-rfp-writer, payroll-prep, hiring-screener, job-post-builder, close-month, pay-the-bills, cash-flow-snapshot (sono per vendite B2B, personale e contabilità interna). `small-business:inventory-planner` e `restock` ragionano sui riordini: con pezzi unici di seconda mano non si applicano.

Le skill di `.claude/skills/` sono copie ferme di marketingskills (MIT): provenienza in `.claude/skills/PROVENIENZA-marketingskills.md`.
