// Miniatury filmów z YouTube: pobiera okładkę każdego filmu z plików materiałów (pole `film`)
// oraz playlist bazy ćwiczeń i zapisuje ją lokalnie w public/img/yt w dwóch rozmiarach WebP.
// Pobiera tylko brakujące. Uruchomienie: npm run materialy (na Macu: wymaga cwebp).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
process.env.CK_PREP = '1';
const { materials, playlists } = await import('../src/content/materialy');

const OUT = path.resolve('public/img/yt');
const TMP = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR || '/tmp'), 'ck-yt-'));
const ids = [...new Set([...materials.map((m) => m.yt).filter(Boolean), ...playlists.map((p) => p.thumb)])];
for (const id of ids) {
  if (fs.existsSync(path.join(OUT, `${id}-480.webp`)) && fs.existsSync(path.join(OUT, `${id}-960.webp`))) continue;
  let buf: Buffer | null = null;
  for (const name of ['maxresdefault', 'sddefault', 'hqdefault']) {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`);
    if (r.ok) { buf = Buffer.from(await r.arrayBuffer()); break; }
  }
  if (!buf) { console.error(`NIE UDAŁO SIĘ pobrać miniatury filmu ${id}. Sprawdź pole "film".`); process.exitCode = 1; continue; }
  const jpg = path.join(TMP, `${id}.jpg`);
  fs.writeFileSync(jpg, buf);
  for (const size of [480, 960]) execFileSync('cwebp', ['-quiet', '-q', '80', '-resize', String(size), String((size * 9) / 16), jpg, '-o', path.join(OUT, `${id}-${size}.webp`)]);
  console.log(`miniatura: ${id}`);
}
fs.rmSync(TMP, { recursive: true, force: true });
