// Przygotowanie PDF-ów do publikacji: kopiuje oryginały z folderu "Materiały edukacyjne" do public/pdf
// (albo nowe wersje z tools/plany/out) pod przyjaznymi nazwami, ustawia metadane (Title, Author, Subject, Keywords) i robi miniatury okładek.
// Oryginałów nie zmienia. Uruchomienie: npm run materialy (na Macu: używa sips i cwebp do miniatur).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PDFDocument } from 'pdf-lib';
process.env.CK_PREP = '1';
const { materials, kinds } = await import('../src/content/materialy');

const SRC = path.resolve('Materiały edukacyjne');
const OUT = path.resolve('public/pdf');
const IMG = path.resolve('public/img/pdf');
const TMP = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR || '/tmp'), 'ck-pdf-'));

// Metadane podane przez właściciela w plikach z treścią stron (materiały dla pacjentów)
const given: Record<string, { title: string; subject: string; keywords: string[] }> = {
  'bol-barku-usg-czy-rezonans': { title: 'Ból barku: czy potrzebujesz badania?', subject: 'USG i rezonans barku: kiedy badanie obrazowe ma sens', keywords: ['ból barku', 'rezonans barku', 'USG barku', 'stożek rotatorów', 'uszkodzenie stożka rotatorów', 'badanie obrazowe'] },
  'bol-barku-stozek-rotatorow-leczenie': { title: 'Ból barku związany ze stożkiem rotatorów: jakie masz możliwości?', subject: 'RCRSP: możliwe ścieżki leczenia bólu barku', keywords: ['ból barku', 'konflikt podbarkowy', 'ciasnota podbarkowa', 'stożek rotatorów', 'RCRSP', 'tendinopatia stożka rotatorów', 'zapalenie kaletki', 'ćwiczenia na bark', 'zastrzyk w bark', 'operacja stożka rotatorów'] },
};

for (const m of materials.filter((x) => x.pdf)) {
  // nowe rozpiski (tools/plany, wzór zaakceptowany 30.11.2026) mają pierwszeństwo przed oryginałem
  const nowy = path.resolve('tools/plany/out', `${m.slug}.pdf`);
  const src = fs.existsSync(nowy) ? nowy : path.join(SRC, m.pdfSrc);
  if (!fs.existsSync(src)) { console.error(`BRAK PLIKU: „Materiały edukacyjne/${m.pdfSrc}” (materiał ${m.slug})`); process.exitCode = 1; continue; }
  const doc = await PDFDocument.load(fs.readFileSync(src), { updateMetadata: false });
  const g = given[m.slug];
  doc.setTitle(g?.title || m.h1.replace(/: darmowy plan$/, ''));
  doc.setAuthor('Jakub Urbańczyk');
  doc.setSubject(g?.subject || m.description);
  // jedno pole z przecinkami (pdf-lib łączy listę spacjami, co zlewa frazy)
  doc.setKeywords([(g?.keywords || [...m.tags, 'wspinaczka', 'plan treningowy', 'ClimbKuba']).join(', ')]);
  doc.setCreator('Jakub Urbańczyk · climbkuba.pl');
  doc.setLanguage('pl-PL');
  fs.writeFileSync(path.join(OUT, m.pdf), await doc.save());
  // miniatura okładki (górna część pierwszej strony, 16:9)
  const png = path.join(TMP, `${m.slug}.png`);
  execFileSync('sips', ['-s', 'format', 'png', '-Z', '2000', src, '--out', png], { stdio: 'ignore' });
  const dim = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', png]).toString();
  const w = Number(dim.match(/pixelWidth: (\d+)/)![1]);
  const h = Math.round((w * 9) / 16);
  const top = kinds[m.kind].cover === 'pdf' ? Math.round(w * 0.045) : Math.round(w * 0.36);
  // osobna pozioma okładka (tools/plany/miniatury.py) zastępuje wycinek pierwszej strony
  const wlasna = path.resolve('tools/plany/miniatury', `${m.slug}.png`);
  const [obraz, kadr] = fs.existsSync(wlasna) ? [wlasna, []] : [png, ['-crop', '0', String(top), String(w), String(h)]];
  for (const size of [480, 960]) execFileSync('cwebp', ['-quiet', '-q', '82', ...kadr, '-resize', String(size), '0', obraz, '-o', path.join(IMG, `${m.slug}-${size}.webp`)]);
  console.log(`${m.pdf}  ←  ${path.relative(process.cwd(), src)}  (${doc.getPageCount()} str.)`);
}
fs.rmSync(TMP, { recursive: true, force: true });
