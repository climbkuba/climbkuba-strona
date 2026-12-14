// UWAGA (15.12.2026): na stronie jest teraz FINALNY PDF od właściciela (dokumenty-ukryte/Polityka_prywatnosci_climbkuba.pdf, 5 stron).
// Nie uruchamiaj tego skryptu, bo nadpisze ten plik starszą wersją z .md.
// Polityka prywatności: z pliku dokumenty-ukryte/Polityka_prywatnosci_climbkuba.md robi PDF obok niego.
// Uruchom: npx tsx tools/polityka-pdf.ts   (potrzebny Google Chrome w /Applications)
// Tekst zmieniasz tylko w pliku .md, potem uruchamiasz to narzędzie i budujesz stronę.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const DIR = path.resolve('dokumenty-ukryte');
const MD = path.join(DIR, 'Polityka_prywatnosci_climbkuba.md');
const PDF = path.join(DIR, 'Polityka_prywatnosci_climbkuba.pdf');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s: string) => esc(s.replace(/\\([\[\]])/g, '$1'))
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\*(.+?)\*/g, '<i>$1</i>');

// Prosty zamiennik Markdown: nagłówki #/##, akapity, listy "- ", tabela z wierszem nagłówka.
function toHtml(md: string) {
  const out: string[] = [];
  let list = false;
  let table: string[][] | null = null;
  const closeList = () => { if (list) { out.push('</ul>'); list = false; } };
  const closeTable = () => {
    if (!table) return;
    const rows = table.filter((r) => r.some((c) => c.trim()) && !r.every((c) => /^-+$/.test(c.trim())));
    const [head, ...body] = rows;
    out.push('<table><thead><tr>' + head.map((c) => `<th>${inline(c.trim().replace(/\*\*/g, ''))}</th>`).join('') + '</tr></thead><tbody>'
      + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c.trim())}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
    table = null;
  };
  const lines = md.split('\n');
  lines.forEach((raw, i) => {
    const l = raw.trimEnd();
    if (l.startsWith('|')) { closeList(); (table ??= []).push(l.slice(1, -1).split('|')); return; }
    closeTable();
    if (!l.trim()) return;
    if (l.startsWith('- ')) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(l.slice(2))}</li>`); return; }
    closeList();
    if (l.startsWith('## ')) out.push(`<h3>${inline(l.slice(3))}</h3>`);
    else if (l.startsWith('# ')) out.push(`<h2>${inline(l.slice(2))}</h2>`);
    else if (i === 0 && /^\*\*.+\*\*$/.test(l)) out.push(`<h1>${inline(l.replace(/\*\*/g, ''))}</h1>`);
    else if (/^\*[^*].*\*$/.test(l)) out.push(`<p class="sub">${inline(l.slice(1, -1))}</p>`);
    else out.push(`<p>${inline(l)}</p>`);
  });
  closeList(); closeTable();
  return out.join('\n');
}

const css = `
@page{size:A4;margin:22mm 20mm 24mm}
body{font:10.5pt/1.45 Arial,Helvetica,sans-serif;color:#111}
h1{font-size:16pt;text-align:center;margin:0}
.sub{text-align:center;font-style:italic;margin:2pt 0 16pt}
h2{font-size:12.5pt;color:#2b4a72;margin:16pt 0 6pt;break-after:avoid}
h3{font-size:10.5pt;color:#2b4a72;margin:11pt 0 5pt;break-after:avoid}
p{margin:0 0 7pt}
ul{margin:0 0 8pt;padding-left:22pt}
li{margin:0 0 4pt}
table{width:100%;border-collapse:collapse;margin:4pt 0 9pt;font-size:9.5pt;break-inside:auto}
th,td{border:.6pt solid #b9c0c8;padding:4pt 6pt;text-align:left;vertical-align:top}
th{background:#e8eef5}
tr{break-inside:avoid}`;

const html = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Polityka prywatności – climbkuba.pl</title><style>${css}</style></head><body>${toHtml(fs.readFileSync(MD, 'utf8'))}</body></html>`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'polityka-'));
const htmlFile = path.join(tmp, 'polityka.html');
const raw = path.join(tmp, 'polityka.pdf');
fs.writeFileSync(htmlFile, html);
execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${raw}`, `file://${htmlFile}`], { stdio: 'ignore' });

// Numery stron "Strona X z Y" na dole, jak w poprzedniej wersji
const doc = await PDFDocument.load(fs.readFileSync(raw));
const font = await doc.embedFont(StandardFonts.Helvetica);
const pages = doc.getPages();
pages.forEach((p, i) => {
  const t = `Strona ${i + 1} z ${pages.length}`;
  p.drawText(t, { x: (p.getWidth() - font.widthOfTextAtSize(t, 8.5)) / 2, y: 30, size: 8.5, font, color: rgb(0.45, 0.47, 0.5) });
});
doc.setTitle('Polityka prywatności – climbkuba.pl');
doc.setAuthor('Jakub Urbańczyk');
fs.writeFileSync(PDF, await doc.save());
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Gotowe: ${PDF} (${pages.length} str.)`);
