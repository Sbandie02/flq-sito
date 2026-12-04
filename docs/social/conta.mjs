// Conta i caratteri dei testi in annunci.md rispetto ai limiti di Meta
// (testo principale 125 visibili, titolo 40, descrizione 30). Uso: node docs/social/conta.mjs
import { readFileSync } from 'node:fs';
const LIMITI = { T: 125, Titolo: 40, Descrizione: 30 };
const righe = readFileSync(new URL('./annunci.md', import.meta.url), 'utf8').split('\n');
let fuori = 0;
for (const r of righe) {
  const m = r.match(/^- (T\d|Titolo|Descrizione): (.+)$/);
  if (!m) continue;
  const tipo = m[1].startsWith('T') && m[1] !== 'Titolo' ? 'T' : m[1];
  const n = [...m[2]].length, max = LIMITI[tipo];
  if (n > max) fuori++;
  console.log(`${n > max ? 'OLTRE' : 'ok   '} ${String(n).padStart(3)}/${max}  ${m[2]}`);
}
process.exit(fuori ? 1 : 0);
