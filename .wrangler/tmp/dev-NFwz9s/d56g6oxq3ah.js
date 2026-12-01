var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/bundle-isv5gX/strip-cf-connecting-ip-header.js
function stripCfConnectingIPHeader(input, init) {
  const request = new Request(input, init);
  request.headers.delete("CF-Connecting-IP");
  return request;
}
__name(stripCfConnectingIPHeader, "stripCfConnectingIPHeader");
globalThis.fetch = new Proxy(globalThis.fetch, {
  apply(target, thisArg, argArray) {
    return Reflect.apply(target, thisArg, [
      stripCfConnectingIPHeader.apply(null, argArray)
    ]);
  }
});

// .wrangler/tmp/pages-sRiC9E/functionsWorker-0.9690486999587999.mjs
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
function stripCfConnectingIPHeader2(input, init) {
  const request = new Request(input, init);
  request.headers.delete("CF-Connecting-IP");
  return request;
}
__name(stripCfConnectingIPHeader2, "stripCfConnectingIPHeader");
__name2(stripCfConnectingIPHeader2, "stripCfConnectingIPHeader");
globalThis.fetch = new Proxy(globalThis.fetch, {
  apply(target, thisArg, argArray) {
    return Reflect.apply(target, thisArg, [
      stripCfConnectingIPHeader2.apply(null, argArray)
    ]);
  }
});
var API_VERSION = "2024-10";
var STATE_KEYS = "(?:stato|attiva|pubblica)";
var cachedToken = null;
var json = /* @__PURE__ */ __name2((body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
}), "json");
function safeEqual(a, b) {
  a = String(a || "");
  b = String(b || "");
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++)
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}
__name(safeEqual, "safeEqual");
__name2(safeEqual, "safeEqual");
function shopHost(env) {
  const s = String(env.SHOPIFY_SHOP || "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!s)
    return null;
  return s.endsWith(".myshopify.com") ? s : s + ".myshopify.com";
}
__name(shopHost, "shopHost");
__name2(shopHost, "shopHost");
async function getToken(env, fetchFn) {
  if (env.SHOPIFY_ADMIN_TOKEN)
    return env.SHOPIFY_ADMIN_TOKEN;
  if (cachedToken && cachedToken.exp > Date.now() + 6e4)
    return cachedToken.token;
  if (!env.SHOPIFY_CLIENT_ID || !env.SHOPIFY_CLIENT_SECRET)
    throw new Error("config");
  const r = await fetchFn("https://" + shopHost(env) + "/admin/oauth/access_token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: env.SHOPIFY_CLIENT_ID, client_secret: env.SHOPIFY_CLIENT_SECRET }).toString()
  });
  if (!r.ok)
    throw new Error("token " + r.status);
  const d = await r.json();
  if (!d.access_token)
    throw new Error("token");
  cachedToken = { token: d.access_token, exp: Date.now() + (Number(d.expires_in) || 3600) * 1e3 };
  return cachedToken.token;
}
__name(getToken, "getToken");
__name2(getToken, "getToken");
async function admin(env, fetchFn, query, variables) {
  const token = await getToken(env, fetchFn);
  const r = await fetchFn("https://" + shopHost(env) + "/admin/api/" + API_VERSION + "/graphql.json", {
    method: "POST",
    headers: { "content-type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query, variables })
  });
  if (r.status === 401) {
    cachedToken = null;
    throw new Error("auth");
  }
  if (!r.ok)
    throw new Error("shopify " + r.status);
  const d = await r.json();
  if (d.errors)
    throw new Error("graphql");
  return d.data;
}
__name(admin, "admin");
__name2(admin, "admin");
function stripState(html) {
  let h = String(html || "");
  const K = STATE_KEYS;
  h = h.replace(new RegExp("<p[^>]*>\\s*" + K + "\\s*:[^<]*<\\/p>\\s*", "gi"), "");
  h = h.replace(new RegExp("(^|>|\\n)\\s*" + K + "\\s*:[^<\\n]*<br\\s*\\/?>\\s*", "gi"), "$1");
  h = h.replace(new RegExp("<br\\s*\\/?>\\s*" + K + "\\s*:[^<\\n]*(?=<\\/|$)", "gi"), "");
  h = h.replace(new RegExp("(^|\\n)\\s*" + K + "\\s*:[^<\\n]*(\\n|$)", "gi"), "$1");
  h = h.replace(/<p[^>]*>\s*<\/p>/gi, "");
  return h.trim();
}
__name(stripState, "stripState");
__name2(stripState, "stripState");
function setDraft(html) {
  return "<p>Stato: bozza</p>" + stripState(html);
}
__name(setDraft, "setDraft");
__name2(setDraft, "setDraft");
var FIELDS = [
  // [chiave nel pannello, etichetta nella descrizione, lunghezza massima]
  ["titolo", "Titolo", 80],
  ["titolo2", "Titolo evidenziato", 80],
  ["testo", "Testo", 200],
  ["fascia", "Fascia", 120],
  ["sezione", "Sezione", 80],
  ["inizio", "Inizio", 16],
  ["fine", "Fine", 16],
  ["colore", "Colore", 20]
];
var COLORI = ["natale", "rosso", "black friday", "nero", "oro", "san valentino", "rosa", "verde", "blu", "bordeaux"];
var DATE_RE = /^\d{1,2}\/\d{1,2}\/\d{4}( \d{1,2}:\d{2})?$/;
function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}
__name(clean, "clean");
__name2(clean, "clean");
var escHtml = /* @__PURE__ */ __name2((t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;"), "escHtml");
function buildDescription(f, bozza) {
  f = f || {};
  const lines = [];
  for (const [k, label, max] of FIELDS) {
    const v = clean(f[k], max);
    if (!v)
      continue;
    if ((k === "inizio" || k === "fine") && !DATE_RE.test(v))
      return { error: "La data di " + label + " va scritta come 01/12/2026 (ora facoltativa: 01/12/2026 18:00)" };
    if (k === "colore" && !/^#[0-9a-f]{6}$/i.test(v) && !COLORI.includes(v.toLowerCase()))
      return { error: "Colore non riconosciuto" };
    lines.push("<p>" + label + ": " + escHtml(v) + "</p>");
  }
  if (!lines.length)
    return { error: "Scrivete almeno il titolo o la fascia" };
  return { html: (bozza ? "<p>Stato: bozza</p>" : "") + lines.join("") };
}
__name(buildDescription, "buildDescription");
__name2(buildDescription, "buildDescription");
function slugify(t) {
  return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);
}
__name(slugify, "slugify");
__name2(slugify, "slugify");
var isVetrina = /* @__PURE__ */ __name2((h) => h === "vetrina" || String(h || "").startsWith("vetrina-"), "isVetrina");
var isBozza = /* @__PURE__ */ __name2((html) => new RegExp("(^|>|\\n)\\s*" + STATE_KEYS + "\\s*:\\s*(bozza|no\\b|spent|disattiv|pausa)", "i").test(String(html || "")), "isBozza");
async function headlessPublicationId(env, fetchFn) {
  if (env.SHOPIFY_PUBLICATION_ID)
    return env.SHOPIFY_PUBLICATION_ID;
  const d = await admin(env, fetchFn, "{ publications(first: 25) { nodes { id name } } }");
  const list = d && d.publications && d.publications.nodes || [];
  const hit = list.find((p) => /headless/i.test(p.name)) || null;
  return hit && hit.id;
}
__name(headlessPublicationId, "headlessPublicationId");
__name2(headlessPublicationId, "headlessPublicationId");
function checkPrezzo(prezzo, barrato, conferma30) {
  const num = /* @__PURE__ */ __name2((v) => v === null || v === void 0 || v === "" ? null : Number(String(v).replace(",", ".")), "num");
  const p = num(prezzo), b = num(barrato);
  if (!(p > 0) || p > 1e6)
    return { error: "Prezzo non valido" };
  if (b !== null && !(b > 0))
    return { error: "Prezzo barrato non valido" };
  if (b !== null && b <= p)
    return { error: "Il prezzo barrato deve essere pi\xF9 alto del prezzo di vendita" };
  if (b !== null && conferma30 !== true)
    return { error: "Confermate che il prezzo barrato \xE8 il pi\xF9 basso degli ultimi 30 giorni" };
  return { price: p.toFixed(2), compareAtPrice: b === null ? null : b.toFixed(2) };
}
__name(checkPrezzo, "checkPrezzo");
__name2(checkPrezzo, "checkPrezzo");
async function cambiaPrezzo(env, fetchFn, { id, prezzo, barrato, conferma30 }) {
  if (!/^gid:\/\/shopify\/Product\/\d+$/.test(String(id || "")))
    return json({ ok: false, error: "Prodotto non valido" }, 400);
  const c = checkPrezzo(prezzo, barrato, conferma30);
  if (c.error)
    return json({ ok: false, error: c.error }, 400);
  try {
    const d = await admin(env, fetchFn, "query($id:ID!){ product(id:$id){ id title variants(first:1){ nodes{ id } } } }", { id });
    const v = d && d.product && d.product.variants && d.product.variants.nodes && d.product.variants.nodes[0];
    if (!v)
      return json({ ok: false, error: "Prodotto non trovato" }, 404);
    const u = await admin(
      env,
      fetchFn,
      "mutation($productId:ID!,$variants:[ProductVariantsBulkInput!]!){ productVariantsBulkUpdate(productId:$productId, variants:$variants){ productVariants{ id price compareAtPrice } userErrors{ field message } } }",
      { productId: id, variants: [{ id: v.id, price: c.price, compareAtPrice: c.compareAtPrice }] }
    );
    const r = u && u.productVariantsBulkUpdate;
    if (!r || r.userErrors && r.userErrors.length)
      return json({ ok: false, error: (r && r.userErrors || []).map((e) => e.message).join("; ") || "Salvataggio non riuscito" }, 422);
    return json({ ok: true, action: "prezzo", title: d.product.title, price: c.price, compareAtPrice: c.compareAtPrice });
  } catch (e) {
    const m = String(e && e.message || "");
    if (m === "config")
      return json({ ok: false, error: "Pannello non ancora attivato: manca la chiave Shopify sul server." }, 503);
    if (m === "auth" || m.startsWith("token"))
      return json({ ok: false, error: "Shopify ha rifiutato la chiave di accesso: va rigenerata." }, 502);
    if (m === "graphql")
      return json({ ok: false, error: "Shopify ha rifiutato l'operazione: controllate i permessi della chiave." }, 502);
    return json({ ok: false, error: "Shopify non risponde, riprova tra poco." }, 502);
  }
}
__name(cambiaPrezzo, "cambiaPrezzo");
__name2(cambiaPrezzo, "cambiaPrezzo");
async function onRequestPost({ request, env }, fetchFn = fetch) {
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return json({ ok: false, error: "Richiesta non valida" }, 400);
  }
  const { action, id, pin, nome, campi, attiva, prezzo, barrato, conferma30 } = body || {};
  if (!env.PANNELLO_PIN || String(env.PANNELLO_PIN).length < 6 || !shopHost(env))
    return json({ ok: false, error: "Pubblicazione non ancora attivata: mancano le impostazioni sul server." }, 503);
  if (!safeEqual(pin, env.PANNELLO_PIN)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ ok: false, error: "PIN non corretto" }, 401);
  }
  if (!["pubblica", "ritira", "crea", "salva", "prezzo"].includes(action))
    return json({ ok: false, error: "Azione non valida" }, 400);
  if (action === "prezzo")
    return cambiaPrezzo(env, fetchFn, { id, prezzo, barrato, conferma30 });
  if (action !== "crea" && !/^gid:\/\/shopify\/Collection\/\d+$/.test(String(id || "")))
    return json({ ok: false, error: "Collezione non valida" }, 400);
  const UPDATE = "mutation($input:CollectionInput!){ collectionUpdate(input:$input){ collection{ id handle } userErrors{ field message } } }";
  try {
    if (action === "crea") {
      const name = clean(nome, 40);
      const slug = slugify(name);
      if (!slug)
        return json({ ok: false, error: "Scrivete il nome della festivit\xE0" }, 400);
      const built = buildDescription(campi, attiva !== true);
      if (built.error)
        return json({ ok: false, error: built.error }, 400);
      const handle = "vetrina-" + slug;
      const ex = await admin(env, fetchFn, "query($h:String!){ collectionByHandle(handle:$h){ id } }", { h: handle });
      if (ex && ex.collectionByHandle)
        return json({ ok: false, error: 'Esiste gi\xE0 una "Vetrina ' + name + '": modificatela dalla sua scheda.' }, 409);
      const c = await admin(
        env,
        fetchFn,
        "mutation($input:CollectionInput!){ collectionCreate(input:$input){ collection{ id handle title } userErrors{ field message } } }",
        { input: { title: "Vetrina " + name, handle, descriptionHtml: built.html } }
      );
      const ce = c && c.collectionCreate;
      if (!ce || ce.userErrors && ce.userErrors.length || !ce.collection)
        return json({ ok: false, error: (ce && ce.userErrors || []).map((e) => e.message).join("; ") || "Creazione non riuscita" }, 422);
      let published = false;
      const pubId = await headlessPublicationId(env, fetchFn);
      if (pubId) {
        const pu = await admin(
          env,
          fetchFn,
          "mutation($id:ID!,$input:[PublicationInput!]!){ publishablePublish(id:$id, input:$input){ userErrors{ field message } } }",
          { id: ce.collection.id, input: [{ publicationId: pubId }] }
        );
        published = !(pu && pu.publishablePublish && pu.publishablePublish.userErrors && pu.publishablePublish.userErrors.length);
      }
      return json({ ok: true, action, id: ce.collection.id, handle: ce.collection.handle, title: ce.collection.title, published });
    }
    const d = await admin(env, fetchFn, "query($id:ID!){ collection(id:$id){ id handle title descriptionHtml } }", { id });
    const col = d && d.collection;
    if (!col)
      return json({ ok: false, error: "Collezione non trovata" }, 404);
    if (!isVetrina(col.handle))
      return json({ ok: false, error: 'Si possono modificare solo le collezioni "Vetrina\u2026"' }, 403);
    let descriptionHtml;
    if (action === "salva") {
      const built = buildDescription(campi, isBozza(col.descriptionHtml));
      if (built.error)
        return json({ ok: false, error: built.error }, 400);
      descriptionHtml = built.html;
    } else {
      descriptionHtml = action === "pubblica" ? stripState(col.descriptionHtml) : setDraft(col.descriptionHtml);
    }
    const u = await admin(env, fetchFn, UPDATE, { input: { id, descriptionHtml } });
    const errs = u && u.collectionUpdate && u.collectionUpdate.userErrors;
    if (errs && errs.length)
      return json({ ok: false, error: errs.map((e) => e.message).join("; ") }, 422);
    return json({ ok: true, action, handle: col.handle, title: col.title });
  } catch (e) {
    const m = String(e && e.message || "");
    if (m === "config")
      return json({ ok: false, error: "Pubblicazione non ancora attivata: manca la chiave Shopify sul server." }, 503);
    if (m === "auth" || m.startsWith("token"))
      return json({ ok: false, error: "Shopify ha rifiutato la chiave di accesso: va rigenerata." }, 502);
    if (m === "graphql")
      return json({ ok: false, error: "Shopify ha rifiutato l'operazione: controllate i permessi della chiave (prodotti e pubblicazioni)." }, 502);
    return json({ ok: false, error: "Shopify non risponde, riprova tra poco." }, 502);
  }
}
__name(onRequestPost, "onRequestPost");
__name2(onRequestPost, "onRequestPost");
function onRequest({ request }) {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204 });
  return json({ ok: false, error: "Metodo non consentito" }, 405);
}
__name(onRequest, "onRequest");
__name2(onRequest, "onRequest");
var COOKIE = "flq_pannello";
var DURATA = 30 * 24 * 3600;
var enc = new TextEncoder();
function utenti(env) {
  const out = {};
  String(env.PANNELLO_UTENTI || "").split(/[;\n]/).forEach((r) => {
    const i = r.indexOf(":");
    if (i <= 0)
      return;
    const u = r.slice(0, i).trim().toLowerCase();
    const p = r.slice(i + 1).trim();
    if (/^[a-z0-9_-]{1,32}$/.test(u) && p.length >= 10)
      out[u] = p;
  });
  return out;
}
__name(utenti, "utenti");
__name2(utenti, "utenti");
function safeEq(a, b) {
  a = String(a);
  b = String(b);
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++)
    d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
__name(safeEq, "safeEq");
__name2(safeEq, "safeEq");
async function chiave(env) {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode("flq-sessione|" + (env.PANNELLO_PIN || "") + "|" + (env.PANNELLO_UTENTI || "")));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}
__name(chiave, "chiave");
__name2(chiave, "chiave");
var b64u = /* @__PURE__ */ __name2((buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
async function firma(env, utente, scad, v = 0) {
  const dati = utente + "." + scad + (v ? "." + v : "");
  return dati + "." + b64u(await crypto.subtle.sign("HMAC", await chiave(env), enc.encode(dati)));
}
__name(firma, "firma");
__name2(firma, "firma");
async function leggi(env, token) {
  const p = String(token || "").split(".");
  if (p.length !== 3 && p.length !== 4)
    return null;
  const [u, scad] = p;
  const v = p.length === 4 ? Number(p[2]) : 0;
  if (!/^[a-z0-9_-]{1,32}$/.test(u) || !(Number(scad) > Date.now() / 1e3) || !utenti(env)[u] || !Number.isInteger(v) || v < 0)
    return null;
  if (!safeEq(await firma(env, u, scad, v), token))
    return null;
  const rec = await scheda(env, u);
  return (rec.v || 0) === v ? u : null;
}
__name(leggi, "leggi");
__name2(leggi, "leggi");
async function scheda(env, u) {
  if (!env.PANNELLO_KV)
    return {};
  try {
    return await env.PANNELLO_KV.get("u:" + u, "json") || {};
  } catch (_) {
    return {};
  }
}
__name(scheda, "scheda");
__name2(scheda, "scheda");
async function salvaScheda(env, u, rec) {
  await env.PANNELLO_KV.put("u:" + u, JSON.stringify(rec));
}
__name(salvaScheda, "salvaScheda");
__name2(salvaScheda, "salvaScheda");
var da64 = /* @__PURE__ */ __name2((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "da64");
var a64 = /* @__PURE__ */ __name2((buf) => btoa(String.fromCharCode(...new Uint8Array(buf))), "a64");
async function hashPwd(pwd, sale) {
  const k = await crypto.subtle.importKey("raw", enc.encode(pwd), "PBKDF2", false, ["deriveBits"]);
  return a64(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: sale, iterations: 1e5, hash: "SHA-256" }, k, 256));
}
__name(hashPwd, "hashPwd");
__name2(hashPwd, "hashPwd");
async function passwordGiusta(env, u, pwd) {
  const rec = await scheda(env, u);
  if (rec.h && rec.s)
    return safeEq(await hashPwd(String(pwd), da64(rec.s)), rec.h);
  const base = utenti(env)[u];
  return !!base && safeEq(String(pwd), base);
}
__name(passwordGiusta, "passwordGiusta");
__name2(passwordGiusta, "passwordGiusta");
function cookieSessione(tok) {
  return `${COOKIE}=${encodeURIComponent(tok)}; Path=/pannello; Max-Age=${DURATA}; HttpOnly; Secure; SameSite=Strict`;
}
__name(cookieSessione, "cookieSessione");
__name2(cookieSessione, "cookieSessione");
async function nuovaSessione(env, u) {
  const rec = await scheda(env, u);
  return cookieSessione(await firma(env, u, Math.floor(Date.now() / 1e3) + DURATA, rec.v || 0));
}
__name(nuovaSessione, "nuovaSessione");
__name2(nuovaSessione, "nuovaSessione");
function cookie(req, nome) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + nome + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}
__name(cookie, "cookie");
__name2(cookie, "cookie");
var json2 = /* @__PURE__ */ __name2((o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...h } }), "json");
var vai = /* @__PURE__ */ __name2((dove, h = {}) => new Response(null, { status: 302, headers: { location: dove, "cache-control": "no-store", ...h } }), "vai");
var attesa = /* @__PURE__ */ __name2((ms) => new Promise((r) => setTimeout(r, ms)), "attesa");
async function onRequest2(ctx) {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (path !== "/pannello" && !path.startsWith("/pannello/"))
    return ctx.next();
  const lista = utenti(env);
  const chi = await leggi(env, cookie(request, COOKIE));
  if (path === "/pannello/accedi") {
    if (chi)
      return vai("/pannello");
    return new Response(paginaAccesso(Object.keys(lista).length > 0), {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "x-frame-options": "DENY" }
    });
  }
  if (path === "/pannello/api/accedi") {
    if (request.method !== "POST")
      return json2({ ok: false, error: "Metodo non valido" }, 405);
    if (!Object.keys(lista).length)
      return json2({ ok: false, error: "Accesso non ancora configurato sul server." }, 503);
    let b = {};
    try {
      b = await request.json();
    } catch (_) {
    }
    const u = String(b.utente || "").trim().toLowerCase();
    const ok = !!lista[u] && await passwordGiusta(env, u, b.password || "");
    if (!ok) {
      await attesa(1200);
      return json2({ ok: false, error: "Utente o password non corretti" }, 401);
    }
    return json2({ ok: true, utente: u }, 200, { "set-cookie": await nuovaSessione(env, u) });
  }
  if (path === "/pannello/esci")
    return vai("/pannello/accedi", { "set-cookie": `${COOKIE}=; Path=/pannello; Max-Age=0; HttpOnly; Secure; SameSite=Strict` });
  if (!chi) {
    if (path.startsWith("/pannello/api/"))
      return json2({ ok: false, error: "Sessione scaduta: rientrate nel pannello." }, 401);
    return vai("/pannello/accedi");
  }
  if (path === "/pannello/api/io") {
    const rec = await scheda(env, chi);
    return json2({ ok: true, utente: chi, profilo: !!env.PANNELLO_KV, cambiata: rec.t || null });
  }
  if (path === "/pannello/api/password") {
    if (request.method !== "POST")
      return json2({ ok: false, error: "Metodo non valido" }, 405);
    if (!env.PANNELLO_KV)
      return json2({ ok: false, error: "Il cambio password non \xE8 ancora attivo: scrivete a Federico." }, 503);
    let b = {};
    try {
      b = await request.json();
    } catch (_) {
    }
    const nuova = String(b.nuova || "");
    if (!await passwordGiusta(env, chi, b.attuale || "")) {
      await attesa(1200);
      return json2({ ok: false, error: "La password attuale non \xE8 corretta." }, 400);
    }
    if (nuova.length < 10)
      return json2({ ok: false, error: "La nuova password deve avere almeno 10 caratteri." }, 400);
    if (nuova.length > 200)
      return json2({ ok: false, error: "La nuova password \xE8 troppo lunga." }, 400);
    if (nuova.toLowerCase().includes(chi))
      return json2({ ok: false, error: "La password non deve contenere il nome utente." }, 400);
    if (nuova === String(b.attuale || ""))
      return json2({ ok: false, error: "La nuova password deve essere diversa da quella attuale." }, 400);
    const rec = await scheda(env, chi);
    const sale = crypto.getRandomValues(new Uint8Array(16));
    await salvaScheda(env, chi, { h: await hashPwd(nuova, sale), s: a64(sale), v: (rec.v || 0) + 1, t: Date.now() });
    return json2({ ok: true }, 200, { "set-cookie": await nuovaSessione(env, chi) });
  }
  if (path === "/pannello/api/esci-ovunque") {
    if (request.method !== "POST")
      return json2({ ok: false, error: "Metodo non valido" }, 405);
    if (!env.PANNELLO_KV)
      return json2({ ok: false, error: "Funzione non ancora attiva: scrivete a Federico." }, 503);
    const rec = await scheda(env, chi);
    await salvaScheda(env, chi, { ...rec, v: (rec.v || 0) + 1 });
    return json2({ ok: true }, 200, { "set-cookie": await nuovaSessione(env, chi) });
  }
  return ctx.next();
}
__name(onRequest2, "onRequest2");
__name2(onRequest2, "onRequest");
function paginaAccesso(attivo) {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Pannello \xB7 First Luxury Queen</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px 16px;font-family:'Jost',sans-serif;color:#F5EDE6;
background:radial-gradient(1200px 600px at 15% 0%,#3A1828 0%,transparent 60%),radial-gradient(900px 500px at 100% 100%,#2A1420 0%,transparent 55%),#120B0F}
.card{width:100%;max-width:420px;background:linear-gradient(180deg,rgba(36,21,28,.92),rgba(24,14,19,.96));border:1px solid rgba(217,180,74,.22);border-radius:18px;padding:44px 36px 34px;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.k{font:500 10px/1 'Jost';letter-spacing:.32em;text-transform:uppercase;color:#D9B44A;text-align:center}
h1.logo{margin:0 0 18px;text-align:center;line-height:0}
h1.logo img{height:auto;width:min(240px,70%);filter:brightness(0) invert(1);opacity:.96}
.rule{width:64px;height:1px;background:linear-gradient(90deg,transparent,#D9B44A,transparent);margin:18px auto 28px}
label{display:block;font:400 11px/1 'Jost';letter-spacing:.18em;text-transform:uppercase;color:#BFA9B3;margin:0 0 8px}
.f{margin-bottom:18px;position:relative}
input{width:100%;height:50px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#fff;font:400 16px 'Jost';padding:0 16px;outline:none;transition:border-color .2s,background .2s}
input:focus{border-color:#D9B44A;background:rgba(255,255,255,.07)}
.eye{position:absolute;right:10px;bottom:9px;height:32px;padding:0 10px;border:0;background:none;color:#BFA9B3;font:400 12px 'Jost';cursor:pointer}
button.go{width:100%;height:52px;margin-top:8px;border:0;border-radius:10px;cursor:pointer;font:500 12px 'Jost';letter-spacing:.24em;text-transform:uppercase;color:#1A0F14;background:linear-gradient(135deg,#E6C76A,#C9A23C);box-shadow:0 10px 24px rgba(217,180,74,.25);transition:transform .15s,opacity .2s}
button.go:hover{transform:translateY(-1px)} button.go:disabled{opacity:.6;cursor:default;transform:none}
.err{min-height:20px;margin-top:14px;text-align:center;font:400 13px 'Jost';color:#F0A3B5}
.foot{margin-top:22px;text-align:center;font:300 12px/1.6 'Jost';color:#8E7883}
.foot a{color:#BFA9B3}
</style></head><body>
<main class="card">
  <h1 class="logo"><img src="/logo-flq.png" alt="First Luxury Queen" width="542" height="178"></h1>
  <div class="k">Pannello di controllo</div>
  <div class="rule"></div>
  ${attivo ? `<form id="f" autocomplete="on">
    <div class="f"><label for="u">Utente</label><input id="u" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></div>
    <div class="f"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" required><button type="button" class="eye" onclick="const p=document.getElementById('p');p.type=p.type==='password'?'text':'password';this.textContent=p.type==='password'?'Mostra':'Nascondi'">Mostra</button></div>
    <button class="go" id="b" type="submit">Entra</button>
    <div class="err" id="e" role="alert"></div>
  </form>` : `<p class="err" style="color:#BFA9B3">Accesso non ancora configurato.</p>`}
  <div class="foot">Area riservata allo staff \xB7 <a href="/">torna al sito</a></div>
</main>
<script>
const f=document.getElementById('f');
if(f) f.addEventListener('submit',async ev=>{ev.preventDefault();const b=document.getElementById('b'),e=document.getElementById('e');b.disabled=true;b.textContent='Accesso\u2026';e.textContent='';
 try{const r=await fetch('/pannello/api/accedi',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({utente:document.getElementById('u').value,password:document.getElementById('p').value})});
  const d=await r.json().catch(()=>({}));if(r.ok&&d.ok){location.replace('/pannello#/panoramica');return;}e.textContent=d.error||'Accesso non riuscito, riprova.';}
 catch(_){e.textContent='Connessione assente, riprova.';}
 b.disabled=false;b.textContent='Entra';});
<\/script></body></html>`;
}
__name(paginaAccesso, "paginaAccesso");
__name2(paginaAccesso, "paginaAccesso");
var routes = [
  {
    routePath: "/pannello/api/vetrina",
    mountPath: "/pannello/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/pannello/api/vetrina",
    mountPath: "/pannello/api",
    method: "",
    middlewares: [],
    modules: [onRequest]
  },
  {
    routePath: "/",
    mountPath: "/",
    method: "",
    middlewares: [onRequest2],
    modules: []
  }
];
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult) {
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: mountMatchResult.path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: () => {
            isFailOpen = true;
          }
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
var drainBody = /* @__PURE__ */ __name2(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = /* @__PURE__ */ __name(class {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof __Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
}, "__Facade_ScheduledController__");
__name2(__Facade_ScheduledController__, "__Facade_ScheduledController__");
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = (request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    };
    #dispatcher = (type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    };
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// ../../../tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/pages-dev-util.ts
function isRoutingRuleMatch(pathname, routingRule) {
  if (!pathname) {
    throw new Error("Pathname is undefined.");
  }
  if (!routingRule) {
    throw new Error("Routing rule is undefined.");
  }
  const ruleRegExp = transformRoutingRuleToRegExp(routingRule);
  return pathname.match(ruleRegExp) !== null;
}
__name(isRoutingRuleMatch, "isRoutingRuleMatch");
function transformRoutingRuleToRegExp(rule) {
  let transformedRule;
  if (rule === "/" || rule === "/*") {
    transformedRule = rule;
  } else if (rule.endsWith("/*")) {
    transformedRule = `${rule.substring(0, rule.length - 2)}(/*)?`;
  } else if (rule.endsWith("/")) {
    transformedRule = `${rule.substring(0, rule.length - 1)}(/)?`;
  } else if (rule.endsWith("*")) {
    transformedRule = rule;
  } else {
    transformedRule = `${rule}(/)?`;
  }
  transformedRule = `^${transformedRule.replaceAll(/\./g, "\\.").replaceAll(/\*/g, ".*")}$`;
  return new RegExp(transformedRule);
}
__name(transformRoutingRuleToRegExp, "transformRoutingRuleToRegExp");

// .wrangler/tmp/pages-sRiC9E/d56g6oxq3ah.js
var define_ROUTES_default = {
  version: 1,
  include: ["/pannello", "/pannello/*"],
  exclude: []
};
var routes2 = define_ROUTES_default;
var pages_dev_pipeline_default = {
  fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    for (const exclude of routes2.exclude) {
      if (isRoutingRuleMatch(pathname, exclude)) {
        return env.ASSETS.fetch(request);
      }
    }
    for (const include of routes2.include) {
      if (isRoutingRuleMatch(pathname, include)) {
        const workerAsHandler = middleware_loader_entry_default;
        if (workerAsHandler.fetch === void 0) {
          throw new TypeError("Entry point missing `fetch` handler");
        }
        return workerAsHandler.fetch(request, env, context);
      }
    }
    return env.ASSETS.fetch(request);
  }
};

// ../../../tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// ../../../tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError2(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-isv5gX/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = pages_dev_pipeline_default;

// ../../../tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-isv5gX/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof __Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
__name(__Facade_ScheduledController__2, "__Facade_ScheduledController__");
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = (request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    };
    #dispatcher = (type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    };
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
//# sourceMappingURL=d56g6oxq3ah.js.map
