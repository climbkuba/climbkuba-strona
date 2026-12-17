// Katalog "Materiały". Każdy materiał to JEDEN plik w folderze materialy/<adres>.md
// (nagłówek z polami + treść). Tematy, typy, "dla kogo", tagi, huby, liczniki i mapa strony
// powstają z tych plików automatycznie. Instrukcja: JAK-DODAC-MATERIAL.md.
// Przy budowie strony działa walidacja: brak wymaganego pola zatrzymuje budowę z opisem błędu.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'materialy');

export type Kind = string;
export type HubId = string;
export type Aud = string;
export type Block = { t: 'p'; html: string } | { t: 'ul'; items: string[] };
export interface Section { id: string; title: string; kind: 'text' | 'faq' | 'important'; blocks: Block[]; faq: { q: string; a: string[]; text: string }[] }
export interface Material {
  slug: string; kind: Kind; hub: HubId; order: number; aud: Aud[]; tags: string[];
  title: string; description: string;
  h1: string; intro: string[]; sections: Section[]; outro: string;
  filmTitle: string; yt: string; minutes: number;
  pdf: string; pdfSrc: string; pdfPages: number;
  readMin: number; related: string[]; schema: 'MedicalWebPage' | 'Article'; playlist: string; collab: string;
  url: string;
}

/* =====================================================================
   USTAWIENIA KATALOGU (tu dodaje się nowy temat, typ albo grupę "dla kogo")
   ===================================================================== */

/** Typy materiałów. `film: true` = wymaga pola `film`; `pdf: true` = wymaga pól `pdf` i `pdf_zrodlo`. */
export const kinds: Record<string, { label: string; seen: string; film: boolean; pdf: boolean; cover: 'film' | 'pdf' }> = {
  pacjent: { label: 'Dla pacjentów', seen: 'Przeczytane', film: false, pdf: true, cover: 'pdf' },
  plan: { label: 'Plan treningowy', seen: 'Przeczytane', film: true, pdf: true, cover: 'film' },
  film: { label: 'Film', seen: 'Obejrzane', film: true, pdf: false, cover: 'film' },
};

/** Grupy "dla kogo". */
export const audiences: Record<string, string> = { bol: 'Mam dolegliwości bólowe', start: 'Zaczynam', trening: 'Trenuję' };

/** Tematy (huby). Kolejność na liście = kolejność w katalogu. Teksty wstępów: brief, punkt 4.2. */
export const hubDefs: { id: string; name: string; intro: string; path: string; collab: string; title: string; description: string }[] = [
  {
    id: 'bark', name: 'Bark', path: 'bark', collab: 'bark',
    intro: 'Barki to obszar, z którym pracuję najczęściej. Znajdziesz tu materiały o bólu barku związanym ze stożkiem rotatorów, o tym, kiedy warto zrobić USG lub rezonans, oraz plany treningowe, które pomagają wzmacniać barki. Jeśli masz dolegliwości bólowe barku, zacznij od materiałów dla pacjentów.',
    title: 'Ból barku: materiały dla pacjentów, filmy i plany | ClimbKuba', description: 'Materiały o bólu barku związanym ze stożkiem rotatorów, o USG i rezonansie oraz plany treningowe na barki. Bezpłatnie, na podstawie aktualnych badań.',
  },
  {
    id: 'palce', name: 'Palce i dłoń', path: 'palec', collab: 'uraz',
    intro: 'Urazy palców zdarzają się wielu wspinaczom. W tym miejscu znajdziesz filmy o najczęstszych problemach, takich jak urazy troczków, zapalenie torebki stawowej czy pochewek ścięgnistych, oraz plany, które pomagają rozsądnie trenować palce. Przy dolegliwościach bólowych palca najważniejsza jest dobra diagnostyka u fizjoterapeuty lub lekarza.',
    title: 'Urazy palców u wspinaczy i trening palców: materiały | ClimbKuba', description: 'Filmy o urazach troczków, torebki stawowej i pochewek ścięgnistych oraz plany treningu palców: rozgrzewka, chwytotablica i lift off.',
  },
  {
    id: 'trening', name: 'Trening', path: 'silowy', collab: 'trening',
    intro: 'Przemyślany trening siłowy i mobility pomagają lepiej znosić obciążenia i wspinać się częściej. Znajdziesz tu plany do zrobienia w domu i na siłowni oraz filmy o tym, jak podejść do treningu i progresu.',
    title: 'Trening siłowy i mobility dla wspinaczy: plany | ClimbKuba', description: 'Darmowe plany treningu siłowego w domu i na siłowni, plany mobility oraz filmy o treningu, progresie i prewencji kontuzji u wspinaczy.',
  },
  {
    id: 'wspinanie-i-zdrowie', name: 'Wspinanie i zdrowie', path: 'start', collab: 'uraz',
    intro: 'Tu trafiły tematy, które nie mieszczą się w jednej kategorii, a mają duży wpływ na wspinanie: obciążenie w sezonie, RED-S, pierwsze kroki na ściance i kilka historii z moich wyjazdów.',
    title: 'Wspinanie i zdrowie: RED-S, sezon, pierwsze kroki | ClimbKuba', description: 'Filmy o obciążeniu w sezonie skałkowym, RED-S we wspinaczce, pierwszej wizycie na ściance i o treningu na wyjazdach.',
  },
];

/** Linijka o współpracy na końcu podstron (teksty właściciela, 16.11.2026). */
export const collabs: Record<string, { text: string; href: string; link: string }> = {
  bark: { text: 'Konsultację fizjoterapeutyczną prowadzę online i stacjonarnie w Katowicach. Jeśli chcesz, żeby ktoś ocenił Twój bark i razem z Tobą ułożył plan powrotu do aktywności, które są dla Ciebie ważne, tutaj przeczytasz, jak to wygląda.', href: '/fizjoterapia/', link: 'Fizjoterapia' },
  uraz: { text: 'Konsultację fizjoterapeutyczną prowadzę online i stacjonarnie w Katowicach. Jeśli chcesz, żeby ktoś ocenił Twoje dolegliwości i razem z Tobą ułożył plan powrotu do aktywności, które są dla Ciebie ważne, tutaj przeczytasz, jak to wygląda.', href: '/fizjoterapia/', link: 'Fizjoterapia' },
  trening: { text: 'Jeśli chcesz trenować pod okiem trenera, który jest jednocześnie fizjoterapeutą i zna realia wspinaczki, tutaj przeczytasz, jak wygląda współpraca treningowa.', href: '/trening/', link: 'Trening' },
};

/** Ścieżki "Zacznij tutaj" (brief, punkt 3). Krok to lista adresów materiałów albo link do strony. */
export interface PathStep { items: string[]; page?: { href: string; label: string }; or?: boolean }
export const paths: { id: string; name: string; steps: PathStep[] }[] = [
  { id: 'bark', name: 'Dolegliwości bólowe barku', steps: [
    { items: ['bol-barku-usg-czy-rezonans'] }, { items: ['bol-barku-stozek-rotatorow-leczenie'] }, { items: ['bol-barku-wspinacz-3-przypadki'] }, { items: ['rezonans-barku-wynik-co-dalej'] }, { items: ['trening-silowy-barkow-dla-wspinaczy'] }, { items: ['cwiczenia-na-barki-na-sciance-wspinaczkowej'] },
  ] },
  { id: 'palec', name: 'Dolegliwości bólowe palca', steps: [
    { items: ['urazy-troczkow-wspinaczka'] }, { items: ['zapalenie-torebki-stawowej-palca-wspinacz'] }, { items: ['zapalenie-pochewek-sciegnistych-wspinacz'] }, { items: ['uraz-miesni-glistowatych-wspinacz'] }, { items: ['uraz-palca-fds-czy-troczek-a4'] }, { items: ['rozgrzewka-palcow-dla-wspinaczy'] },
  ] },
  { id: 'silowy', name: 'Chcę zacząć trening siłowy', steps: [
    { items: ['trening-silowy-dla-wspinaczy-dlaczego'] }, { items: ['trening-silowy-w-domu-dla-wspinaczy', 'trening-silowy-dla-wspinaczy-silownia'], or: true }, { items: ['mobility-bioder-dla-wspinaczy', 'mobility-kregoslupa-dla-wspinaczy', 'mobility-barkow-dla-wspinaczy'] }, { items: [], page: { href: '/materialy/baza-cwiczen/', label: 'Baza ćwiczeń' } },
  ] },
  { id: 'start', name: 'Zaczynam wspinanie', steps: [
    { items: ['pierwszy-raz-na-sciance-wspinaczkowej'] }, { items: ['rozgrzewka-palcow-dla-wspinaczy'] }, { items: ['sezon-skalkowy-obciazenie-treningowe'] }, { items: ['chwytotablica-dla-poczatkujacych'] },
  ] },
];

/** Baza ćwiczeń: playlisty kanału @climbkuba. */
export const playlists = [
  { id: 'power', name: 'Power', yt: 'Ćwiczenia POWER', list: 'PLOQHFxId2qyU', thumb: '3LqAkWxWUbY' },
  { id: 'mobility', name: 'Mobility', yt: 'ćwiczenia MOBILITY', list: 'PLJaeRNZnk4lQ', thumb: 'RcDPGPhSTUQ' },
  { id: 'plyo', name: 'Plyo', yt: 'ćwiczenia PLYO', list: 'PLPU92T8OtlzM', thumb: 'mnWeDzJ4DDM' },
  { id: 'upper-body', name: 'Górna część ciała', yt: 'Ćwiczenia UPPER BODY', list: 'PLMY-tr19qkKsUdJwQGqSzuFnF6I7dOZ1z', thumb: '1tHpwwTdYcg' },
  { id: 'lower-body', name: 'Dolna część ciała', yt: 'Ćwiczenia LOWER BODY', list: 'PLMY-tr19qkKt2Vq8oE3DGPFpeIitA2o80', thumb: '6MSpDw9HOs8' },
  { id: 'core', name: 'Core', yt: 'Ćwiczenia na CORE', list: 'PLMY-tr19qkKtFR3FRPRr_YyBvdIVDGpc9', thumb: 'fxemXClDndM' },
].map((p) => ({ ...p, url: `https://www.youtube.com/playlist?list=${p.list}` }));
export const playlistOf = (id: string) => playlists.find((p) => p.id === id);

/* =====================================================================
   WCZYTYWANIE PLIKÓW
   ===================================================================== */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s: string) => esc(s.trim()).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
const plain = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function parseBody(body: string) {
  const lines = body.split('\n');
  let i = lines.findIndex((l) => l.startsWith('# '));
  const h1 = i >= 0 ? lines[i].slice(2).trim() : '';
  i++;
  const intro: string[] = [];
  for (; i < lines.length && !lines[i].startsWith('## '); i++) { const l = lines[i].trim(); if (l) intro.push(l); }
  const sections: Section[] = [];
  let outro = '';
  let cur: Section | null = null;
  let para: string[] = [];
  let list: string[] = [];
  let q: { q: string; a: string[]; text: string } | null = null;
  const flush = () => {
    if (!cur) return;
    if (list.length) { cur.blocks.push({ t: 'ul', items: list.map(inline) }); list = []; }
    if (para.length) {
      const text = para.join(' ');
      if (q) { q.a.push(inline(text)); q.text += (q.text ? ' ' : '') + plain(text); }
      else if (/^Cały materiał obejrzysz na moim kanale YouTube\.?$/.test(text)) outro = text;
      else cur.blocks.push({ t: 'p', html: inline(text) });
      para = [];
    }
  };
  for (; i < lines.length; i++) {
    const raw = lines[i];
    const l = raw.trim();
    if (raw.startsWith('## ')) {
      flush(); q = null;
      const title = raw.slice(3).trim();
      const kind = /^Najczęstsze pytania/.test(title) ? 'faq' : /^Ważne/.test(title) ? 'important' : 'text';
      cur = { id: slugify(title), title, kind, blocks: [], faq: [] };
      sections.push(cur);
      continue;
    }
    if (!cur) continue;
    if (!l || l === '---') { flush(); continue; }
    const bold = l.match(/^\*\*(.+)\*\*$/);
    if (cur.kind === 'faq' && bold) { flush(); q = { q: bold[1].trim(), a: [], text: '' }; cur.faq.push(q); continue; }
    if (l.startsWith('- ')) { if (para.length) flush(); list.push(l.slice(2)); continue; }
    if (list.length) flush();
    para.push(l);
  }
  flush();
  return { h1, intro, outro, sections };
}

function parseFile(file: string) {
  const txt = fs.readFileSync(path.join(DIR, file), 'utf-8').replace(/\r\n/g, '\n');
  const m = txt.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm: Record<string, string> = {};
  if (m) for (const line of m[1].split('\n')) { const k = line.match(/^([a-z_]+):\s*(.*)$/); if (k) fm[k[1]] = k[2].trim(); }
  return { fm, body: m ? m[2] : txt, hasHeader: !!m };
}
const listOf = (v = '') => v.replace(/^\[|\]$/g, '').split(',').map((x) => x.trim()).filter(Boolean);

function build(): Material[] {
  const errors: string[] = [];
  const out: Material[] = [];
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).sort();
  // narzędzia (npm run materialy) dopiero tworzą miniatury i PDF-y, więc wtedy nie sprawdzamy, czy już są
  const exists = (rel: string) => process.env.CK_PREP === '1' || fs.existsSync(path.join(ROOT, rel));
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const err = (msg: string) => errors.push(`• ${file}: ${msg}`);
    if (!/^[a-z0-9-]+$/.test(slug)) err('nazwa pliku może mieć tylko małe litery bez polskich znaków, cyfry i myślniki (to będzie adres strony)');
    const { fm, body, hasHeader } = parseFile(file);
    if (!hasHeader) { err('brakuje nagłówka z polami między liniami "---" na początku pliku'); continue; }
    for (const k of ['tytul_google', 'opis_google', 'typ', 'temat', 'dla', 'tagi', 'powiazane', 'wspolpraca', 'schema']) if (!fm[k]) err(`brakuje wymaganego pola "${k}"`);
    const kind = kinds[fm.typ];
    if (fm.typ && !kind) err(`nieznany typ "${fm.typ}" (dozwolone: ${Object.keys(kinds).join(', ')})`);
    if (fm.temat && !hubDefs.find((h) => h.id === fm.temat)) err(`nieznany temat "${fm.temat}" (dozwolone: ${hubDefs.map((h) => h.id).join(', ')})`);
    const aud = listOf(fm.dla);
    aud.filter((a) => !audiences[a]).forEach((a) => err(`nieznana wartość w polu "dla": "${a}" (dozwolone: ${Object.keys(audiences).join(', ')})`));
    if (fm.wspolpraca && !collabs[fm.wspolpraca]) err(`nieznana wartość pola "wspolpraca": "${fm.wspolpraca}" (dozwolone: ${Object.keys(collabs).join(', ')})`);
    if (fm.schema && !['MedicalWebPage', 'Article'].includes(fm.schema)) err('pole "schema" musi mieć wartość MedicalWebPage albo Article');
    if (fm.playlista && !playlistOf(fm.playlista)) err(`nieznana playlista "${fm.playlista}" (dozwolone: ${playlists.map((p) => p.id).join(', ')})`);
    if (kind?.film) {
      if (!/^[A-Za-z0-9_-]{11}$/.test(fm.film || '')) err('brakuje pola "film" (11 znaków z adresu filmu na YouTube, po "v=")');
      else if (!exists(`public/img/yt/${fm.film}-480.webp`)) err(`brakuje miniatury filmu ${fm.film}. Uruchom: npm run materialy`);
    }
    if (fm.typ === 'film' && !(parseInt(fm.czas_filmu || '', 10) > 0)) err('brakuje pola "czas_filmu" (długość filmu w minutach)');
    if (kind?.pdf) {
      if (!fm.pdf || !fm.pdf_zrodlo) err('brakuje pola "pdf" (nazwa pliku na stronie) albo "pdf_zrodlo" (nazwa oryginału w folderze „Materiały edukacyjne”)');
      else if (!exists(`public/pdf/${fm.pdf}`)) err(`brakuje pliku public/pdf/${fm.pdf}. Uruchom: npm run materialy`);
      if (kind.cover === 'pdf' && fm.pdf && !exists(`public/img/pdf/${slug}-480.webp`)) err('brakuje miniatury okładki PDF. Uruchom: npm run materialy');
    }
    const b = parseBody(body);
    if (!b.h1) err('brakuje nagłówka strony (linia zaczynająca się od "# ")');
    if (!b.intro.length) err('brakuje wstępu (akapit pod nagłówkiem "# ")');
    if (!b.sections.length) err('brakuje sekcji (nagłówki zaczynające się od "## ")');
    const words = [b.intro.join(' '), ...b.sections.map((x) => x.blocks.map((bl) => (bl.t === 'p' ? bl.html : bl.items.join(' '))).join(' ') + ' ' + x.faq.map((f) => f.q + ' ' + f.text).join(' '))].join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    out.push({
      slug, kind: fm.typ, hub: fm.temat, order: parseInt(fm.kolejnosc || '99', 10), aud, tags: listOf(fm.tagi),
      title: fm.tytul_google, description: fm.opis_google,
      h1: b.h1, intro: b.intro, sections: b.sections, outro: b.outro,
      filmTitle: fm.tytul_filmu || '', yt: fm.film || '', minutes: parseInt(fm.czas_filmu || '0', 10),
      pdf: fm.pdf || '', pdfSrc: fm.pdf_zrodlo || '', pdfPages: parseInt(fm.pdf_stron || '0', 10),
      // czas czytania: co najmniej 5 minut (decyzja właściciela), a gdy tekst jest dłuższy: wyliczony
      readMin: Math.max(5, Math.round(words / 190)),
      related: listOf(fm.powiazane), schema: fm.schema as Material['schema'], playlist: fm.playlista || '', collab: fm.wspolpraca,
      // adres pod tematem (uwaga kolegi o SEO): /materialy/wspinanie-i-zdrowie/red-s-wspinaczka/
      url: `/materialy/${fm.temat}/${slug}/`,
    });
  }
  const slugs = new Set(out.map((m) => m.slug));
  out.forEach((m) => m.related.filter((r) => !slugs.has(r)).forEach((r) => errors.push(`• ${m.slug}.md: pole "powiazane" wskazuje materiał "${r}", którego nie ma`)));
  out.forEach((m) => { if (m.related.length < 2) errors.push(`• ${m.slug}.md: pole "powiazane" powinno mieć co najmniej 2 materiały`); });
  hubDefs.forEach((h) => { if (slugs.has(h.id)) errors.push(`• ${h.id}.md: adres koliduje z adresem tematu /materialy/${h.id}/`); });
  paths.forEach((p) => p.steps.forEach((s) => s.items.filter((x) => !slugs.has(x)).forEach((x) => errors.push(`• ścieżka "${p.name}": krok wskazuje materiał "${x}", którego nie ma`))));
  // linki w treści zapisane jako /materialy/nazwa-pliku/ prowadzą pod właściwy temat
  const urlOf = new Map(out.map((m) => [m.slug, m.url]));
  const fix = (h: string) => h.replace(/href="\/materialy\/([a-z0-9-]+)\/?"/g, (all, x) => (urlOf.has(x) ? `href="${urlOf.get(x)}"` : all));
  out.forEach((m) => m.sections.forEach((sec) => {
    sec.blocks.forEach((bl) => { if (bl.t === 'p') bl.html = fix(bl.html); else bl.items = bl.items.map(fix); });
    sec.faq.forEach((f) => { f.a = f.a.map(fix); });
  }));
  if (errors.length) throw new Error(`\n\nMATERIAŁY: znaleziono błędy, budowa strony zatrzymana.\n${errors.join('\n')}\n\nInstrukcja: JAK-DODAC-MATERIAL.md\n`);
  return out;
}

export const materials = build();
export const bySlug = (slug: string) => materials.find((m) => m.slug === slug)!;
export const kindOf = (m: Material) => kinds[m.kind];

/** Huby z materiałami (uporządkowanymi polem `kolejnosc`). Temat bez materiałów nie jest pokazywany. */
export const hubs = hubDefs
  .map((h) => ({ ...h, items: materials.filter((m) => m.hub === h.id).sort((a, b) => a.order - b.order || a.h1.localeCompare(b.h1, 'pl')).map((m) => m.slug) }))
  .filter((h) => h.items.length > 0);
export const hubOf = (id: HubId) => hubs.find((h) => h.id === id)!;
/** Wartości filtrów, które faktycznie występują w materiałach. */
export const usedKinds = Object.keys(kinds).filter((k) => materials.some((m) => m.kind === k));
export const usedAud = Object.keys(audiences).filter((a) => materials.some((m) => m.aud.includes(a)));
export const allTags = [...new Set(materials.flatMap((m) => m.tags))];

/** Miejsce materiału (albo strony, np. /materialy/baza-cwiczen/) w ścieżkach: poprzedni i następny krok. */
export function pathSpots(slug: string) {
  const res: { path: string; pathName: string; n: number; total: number; prev: PathStep | null; next: PathStep | null }[] = [];
  for (const p of paths) {
    const i = p.steps.findIndex((s) => s.items.includes(slug) || s.page?.href === slug);
    if (i >= 0) res.push({ path: p.id, pathName: p.name, n: i + 1, total: p.steps.length, prev: p.steps[i - 1] || null, next: p.steps[i + 1] || null });
  }
  return res;
}
/** Adres pierwszej pozycji kroku (materiał albo strona). */
export const stepHref = (s: PathStep, pathId: string) => (s.items.length ? `${bySlug(s.items[0]).url}?sciezka=${pathId}` : s.page!.href);

/* ---------- teksty katalogu ---------- */
export const mat = {
  // brief, punkt 4.1
  home: {
    title: 'Materiały edukacyjne: bark, palce i trening wspinaczy | ClimbKuba',
    description: 'Bezpłatne materiały o barkach, palcach i treningu wspinaczy: filmy, plany treningowe i materiały dla pacjentów w PDF. Bez zapisu na listę mailową.',
    h1: 'Materiały edukacyjne',
    intro: [
      'Tu zebrałem materiały o barkach, palcach i treningu wspinaczy, które przygotowałem przez ostatnie lata: filmy, plany treningowe i materiały dla pacjentów do pobrania w PDF. Wszystkie są bezpłatne i nie trzeba zapisywać się na listę mailową.',
      'Jeśli masz dolegliwości bólowe, dobrym początkiem będą materiały dla pacjentów i filmy o urazach. Pomogą Ci spokojnie zrozumieć, co może się dziać i jakie masz możliwości. Jeśli chcesz trenować świadomie, zajrzyj do planów treningowych i do bazy ćwiczeń na moim kanale YouTube.',
      'Każdy materiał opieram na aktualnych badaniach i na doświadczeniu z pracy z pacjentami. To wiedza edukacyjna, która nie zastąpi badania u fizjoterapeuty czy lekarza, ale może pomóc Ci lepiej przygotować się do takiej wizyty.',
    ],
    // okładka katalogu: trzy miniatury (decyzja właściciela, 16.11.2026)
    cover: ['bol-barku-usg-czy-rezonans', 'urazy-troczkow-wspinaczka', 'trening-silowy-barkow-dla-wspinaczy'],
  },
  // brief, punkt 4.3
  paths: { h: 'Nie wiesz, od czego zacząć?', p: 'Wybierz ścieżkę, która najlepiej pasuje do Twojej sytuacji. Każda prowadzi krok po kroku przez materiały, które się uzupełniają.', label: 'Zacznij tutaj' },
  // brief, punkt 4.4
  baza: {
    title: 'Baza ćwiczeń dla wspinaczy: playlisty na YouTube | ClimbKuba',
    description: 'Baza ćwiczeń na kanale ClimbKuba: power, mobility, plyo, górna i dolna część ciała oraz core. Każde ćwiczenie to krótki film z pokazaniem techniki.',
    h1: 'Baza ćwiczeń',
    text: 'Na moim kanale YouTube prowadzę bazę ćwiczeń podzieloną na playlisty: power, mobility, plyo, górna część ciała, dolna część ciała i core. Każde ćwiczenie to krótki film z pokazaniem techniki. Możesz tu szukać inspiracji do własnego treningu albo sprawdzić, jak wykonać ćwiczenie z planu.',
    cta: 'Zobacz na YouTube', link: 'Zobacz ćwiczenia w bazie',
  },
  next: 'Następny krok', prev: 'Poprzedni krok', backToPath: 'Wróć do ścieżki', pathLabel: 'Ścieżka', back: 'Wróć', related: 'Powiązane materiały',
  pdf: 'Pobierz PDF', watch: 'Obejrzyj na YouTube', subscribe: 'Subskrybuj kanał', subscribeLong: 'Subskrybuj kanał na YouTube',
  // Uniwersalny przycisk na stronach Materiałów (pasek u góry, obok „Obejrzyj na YouTube” i w treści): prowadzi na Kontakt (słowa właściciela, 17.12.2026)
  book: 'Umów wizytę', bookHref: '/kontakt/',
  // materiały treningowe (współpraca „trening”): „Rozpocznij współpracę” od razu do formularza (prośba właściciela 17.12.2026; tekst z przycisku strony Trening)
  start: 'Rozpocznij współpracę', startHref: '/trening/zgloszenie/',
  // ramka autora (tekst właściciela, 16.11.2026)
  author: {
    name: 'Jakub Urbańczyk', role: 'fizjoterapeuta i trener przygotowania motorycznego',
    text: 'Jestem fizjoterapeutą, trenerem przygotowania motorycznego i aktywnym sportowcem. Od zakończenia studiów pracuję prawie wyłącznie z barkami. Sam trenuję i się wspinam, więc dobrze rozumiem, jak frustrujące jest, gdy ciało przestaje tolerować ruchy, które wcześniej były normalne.',
    link: 'Poznaj mnie bliżej', href: '/o-mnie/',
  },
  footnote: ['Autor: Jakub Urbańczyk, fizjoterapeuta i trener przygotowania motorycznego, ClimbKuba', 'Materiał edukacyjny. Nie zastępuje indywidualnej konsultacji.'],
  // napisy interfejsu (zatwierdzone przez właściciela 16.11.2026, część D listy SEO-zmiany)
  ui: {
    crumb: 'Materiały', search: 'Szukaj w materiałach', searchPh: 'np. rezonans barku, troczki, chwytotablica…',
    fTopic: 'Temat', fKind: 'Typ', fAud: 'Dla kogo', all: 'Wszystkie', baza: 'Baza ćwiczeń',
    empty: 'Nie ma materiałów dla tych ustawień.', clear: 'Wyczyść filtry',
    toc: 'Spis treści', tags: 'Tagi', step: 'krok', of: 'z', hubsLabel: 'Tematy', catalog: 'Wszystkie materiały',
    minRead: 'min czytania', minFilm: 'min', pages: 'stron', pdfTag: 'PDF', filmTag: 'film',
    pathDone: 'Ścieżka ukończona', or: 'albo', mark: 'Oznacz jako', allMaterials: 'Wszystkie materiały',
    date: '2026-12-14',
  },
};
export const youtubeChannel = 'https://www.youtube.com/@climbkuba';
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const plMat = (n: number) => (n === 1 ? 'materiał' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'materiały' : 'materiałów');
export const thumbOf = (m: Material) => (kinds[m.kind].cover === 'pdf' ? `/img/pdf/${m.slug}` : `/img/yt/${m.yt}`);
/** Krótki opis pod tytułem karty: długość filmu albo PDF + czas czytania. */
export const metaOf = (m: Material) =>
  m.kind === 'film'
    ? [kinds.film.label, `${m.minutes} ${mat.ui.minFilm}`]
    : kinds[m.kind].film
      ? [`${mat.ui.pdfTag} + ${mat.ui.filmTag}`, `${m.readMin} ${mat.ui.minRead}`]
      : [mat.ui.pdfTag, ...(m.pdfPages ? [`${m.pdfPages} ${mat.ui.pages}`] : []), `${m.readMin} ${mat.ui.minRead}`];

/** Główny przycisk na stronach Materiałów: przy treningu „Rozpocznij współpracę” (formularz), w pozostałych „Umów wizytę” (Kontakt). */
export const ctaFor = (collab?: string) => collab === 'trening'
  ? { label: mat.start, href: mat.startHref, track: 'formularz' }
  : { label: mat.book, href: mat.bookHref, track: 'umow' };
