// Katalog Materiały: wyszukiwarka i filtry, ścieżki "Zacznij tutaj" z postępem, spis treści, pasek czytania
// i zdarzenia do pomiaru. Stan postępu jest tylko w przeglądarce użytkownika (localStorage), bez kont i danych osobowych.
import Fuse from 'fuse.js';

const $ = <T extends HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
const vt = (fn: () => void) => {
  const d = document as any;
  if (reduced || !d.startViewTransition) return fn();
  // szybkie kolejne zmiany przerywają poprzednie przejście: to nie błąd, więc wyciszamy odrzucone obietnice
  // Zabezpieczenie: jeśli przeglądarka nie uruchomi animowanej zmiany (karta w tle, trwa inne przejście),
  // zmiana i tak się wykona, najpóźniej po 180 ms. Dzięki temu zakładki i filtry działają zawsze.
  let done = false;
  const once = () => { if (!done) { done = true; fn(); } };
  setTimeout(once, 180);
  try {
    const t = d.startViewTransition(once);
    t.finished?.catch(() => {});
    t.ready?.catch(() => {});
    t.updateCallbackDone?.catch(() => {});
  } catch { once(); }
};

/* ---------- pomiar: jedno miejsce na zdarzenia ---------- */
// Analityka nie jest jeszcze podłączona (decyzja przy publikacji). Zdarzenia trafiają do Plausible albo dataLayer,
// jeśli któreś z nich istnieje na stronie; inaczej nic się nie wysyła.
function track(name: string, props: Record<string, string> = {}) {
  try {
    const w = window as any;
    if (typeof w.plausible === 'function') w.plausible(name, { props });
    if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: name, ...props });
  } catch {}
}
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (!el) return;
  track(el.dataset.track!, { label: el.dataset.trackLabel || el.getAttribute('href') || '', page: location.pathname });
});

/* ---------- "obejrzane / przeczytane" ---------- */
const KEY = 'ck-mat-seen';
const load = (): Set<string> => {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return new Set(Array.isArray(v) ? v : []); } catch { return new Set(); }
};
const save = (s: Set<string>) => { try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {} };
let seen = load();

function paintSeen() {
  $$('[data-seen]').forEach((el) => el.classList.toggle('is-seen', seen.has(el.dataset.seen!)));
  $$('[data-seen-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(seen.has(b.dataset.seenToggle!))));
  $$('[data-path]').forEach((p) => {
    const steps = $$('[data-step]', p);
    let done = 0;
    steps.forEach((st) => {
      const items = (st.dataset.items || '').split(' ').filter(Boolean);
      const ok = items.some((i) => seen.has(i)) || (!!st.dataset.page && seen.has('page:' + st.dataset.page));
      st.classList.toggle('is-done', ok);
      if (ok) done++;
    });
    const n = $('[data-path-done]', p);
    if (n) n.textContent = String(done);
    const bar = $('.path__bar i', p);
    if (bar) bar.style.transform = `scaleX(${steps.length ? done / steps.length : 0})`;
    const complete = steps.length > 0 && done === steps.length;
    p.classList.toggle('is-complete', complete);
    const mini = $(`[data-path-mini="${p.dataset.path}"]`);
    if (mini) { const b = $('b', mini); if (b) b.textContent = String(done); mini.classList.toggle('is-complete', complete); }
  });
}
function mark(id: string, on = true) {
  if (on) seen.add(id); else seen.delete(id);
  save(seen);
  paintSeen();
}
$$('[data-seen-toggle]').forEach((b) =>
  b.addEventListener('click', (e) => {
    e.preventDefault();
    const id = b.dataset.seenToggle!;
    mark(id, !seen.has(id));
  }),
);
addEventListener('storage', (e) => { if (e.key === KEY) { seen = load(); paintSeen(); } });
addEventListener('pageshow', () => { seen = load(); paintSeen(); });
paintSeen();
// Strona-krok (np. baza ćwiczeń): wizyta na niej zalicza krok
$$('[data-seen-page]').forEach((el) => mark(el.dataset.seenPage!));

/* ---------- ścieżki: zakładki ---------- */
$$('[data-paths]').forEach((box) => {
  const tabs = $$('[role="tab"]', box);
  const panels = $$('[role="tabpanel"]', box);
  if (!tabs.length) return;
  const show = (i: number, focus = false, animate = true) => {
    const run = () => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; });
    };
    if (animate) vt(run); else run();
    if (focus) tabs[i].focus();
    try { sessionStorage.setItem('ck-path', tabs[i].dataset.pathTab!); } catch {}
    dispatchEvent(new Event('ck-layout'));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      show((i + d + tabs.length) % tabs.length, true);
    });
  });
  // ścieżka z adresu (?sciezka=bark, np. z linku „Wróć do ścieżki”), a gdy jej nie ma: ostatnio oglądana
  try {
    const cur = new URLSearchParams(location.search).get('sciezka') || sessionStorage.getItem('ck-path');
    const i = tabs.findIndex((t) => t.dataset.pathTab === cur);
    if (i >= 0) show(i, false, false);
  } catch {}
});

/* ---------- link „Wróć”: tam, skąd przyszedł odwiedzający ---------- */
$$<HTMLAnchorElement>('[data-back]').forEach((a) => {
  let from: URL | null = null;
  try { from = document.referrer ? new URL(document.referrer) : null; } catch {}
  const inside = !!from && from.origin === location.origin && from.pathname.startsWith('/materialy/') && from.pathname !== location.pathname && history.length > 1;
  // wejście prosto z linku ścieżki (bez poprzedniej strony Materiałów): wróć do tej ścieżki w katalogu
  try {
    const p = new URLSearchParams(location.search).get('sciezka');
    if (p && document.querySelector(`[data-next-path="${CSS.escape(p)}"]`)) a.href = `/materialy/?sciezka=${encodeURIComponent(p)}#sciezki`;
  } catch {}
  a.addEventListener('click', (e) => {
    if (!inside || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    history.back();
  });
});

// Pasek ścieżki i „Następny krok”: pokazujemy ścieżkę, z której przyszedł odwiedzający (?sciezka=),
// a gdy jej nie ma: ostatnio oglądaną albo pierwszą pasującą
try {
  const sp = new URLSearchParams(location.search).get('sciezka');
  if (sp) sessionStorage.setItem('ck-path', sp);
  const cur = sessionStorage.getItem('ck-path');
  const boxes = $$('[data-next-path]');
  if (boxes.length) {
    const pick = boxes.some((b) => b.dataset.nextPath === cur) ? cur : boxes[0].dataset.nextPath;
    boxes.forEach((b) => { b.hidden = b.dataset.nextPath !== pick; });
  }
} catch {}

/* ---------- katalog: wyszukiwarka na żywo i filtry ---------- */
const plMat = (n: number) => (n === 1 ? 'materiał' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'materiały' : 'materiałów');
const cat = $('[data-catalog]');
if (cat) {
  const grid = $('[data-cat-grid]', cat)!;
  const cards = $$('[data-card]', grid);
  const input = $<HTMLInputElement>('[data-cat-q]', cat)!;
  const chips = $$('[data-f]', cat);
  const nEl = $('[data-cat-n]', cat)!;
  const wordEl = $('[data-cat-word]', cat)!;
  const tagEl = $('[data-cat-tag]', cat)!;
  const empty = $('[data-cat-empty]', cat)!;
  const clears = $$('[data-cat-clear]', cat);
  const state: Record<string, string> = { hub: '', kind: '', aud: '', tag: '', q: '' };
  const urlKey: Record<string, string> = { hub: 'temat', kind: 'typ', aud: 'dla', tag: 'tag', q: 'q' };

  const docs = cards.map((c, i) => ({
    i,
    title: norm($('.mcard__title', c)?.textContent || ''),
    tags: norm((c.dataset.tags || '').replace(/\|/g, ' ')),
    text: norm(c.dataset.search || ''),
  }));
  // Dokładne trafienia liczą się najmocniej; odmiana (troczek / troczków) przez początek słowa;
  // literówki łapie Fuse, ale tylko w tytułach i tagach, żeby nie dopasowywał wszystkiego
  const fuse = new Fuse(docs, { keys: ['title', 'tags'], threshold: 0.26, ignoreLocation: true, minMatchCharLength: 4 });
  const search = (q: string): Map<number, number> | null => {
    const tokens = norm(q).split(/\s+/).filter((t) => t.length >= 2);
    if (!tokens.length) return null;
    const fuzzy = new Map(tokens.filter((t) => t.length >= 5).map((t) => [t, new Set(fuse.search(t).map((r) => r.item.i))]));
    const score = new Map<number, number>();
    docs.forEach((d) => {
      let s = 0;
      for (const t of tokens) {
        const stem = t.length >= 6 ? t.slice(0, -2) : t;
        let hit = 0;
        if (d.title.includes(t)) hit = 4; else if (d.tags.includes(t)) hit = 3; else if (d.text.includes(t)) hit = 2;
        else if (stem !== t && (d.title.includes(stem) || d.tags.includes(stem))) hit = 1.5;
        else if (stem !== t && d.text.includes(stem)) hit = 1;
        else if (fuzzy.get(t)?.has(d.i)) hit = 0.5;
        if (!hit) return;
        s += hit;
      }
      score.set(d.i, s);
    });
    return score;
  };

  const syncUrl = () => {
    const u = new URL(location.href);
    Object.entries(urlKey).forEach(([k, p]) => { if (state[k]) u.searchParams.set(p, state[k]); else u.searchParams.delete(p); });
    history.replaceState(null, '', u.pathname + (u.searchParams.toString() ? '?' + u.searchParams : '') + u.hash);
  };

  const apply = (animate = true) => {
    const run = () => {
      const found = search(state.q);
      let n = 0;
      const order = cards.map((_, i) => i);
      cards.forEach((c, i) => {
        const ok =
          (!state.hub || c.dataset.hub === state.hub) &&
          (!state.kind || c.dataset.kind === state.kind) &&
          (!state.aud || (c.dataset.aud || '').split(' ').includes(state.aud)) &&
          (!state.tag || (c.dataset.tags || '').split('|').includes(state.tag)) &&
          (!found || found.has(i));
        c.hidden = !ok;
        if (ok) n++;
      });
      if (found) order.sort((a, b) => (found.get(b) || 0) - (found.get(a) || 0) || a - b);
      order.forEach((i) => grid.append(cards[i]));
      nEl.textContent = String(n);
      wordEl.textContent = plMat(n);
      empty.hidden = n > 0;
      const active = Object.values(state).some(Boolean);
      clears.forEach((b) => { if (!b.closest('[data-cat-empty]')) b.hidden = !active; });
      tagEl.hidden = !state.tag;
      tagEl.textContent = state.tag ? `#${state.tag}` : '';
      chips.forEach((b) => b.setAttribute('aria-pressed', String((state[b.dataset.f!] || '') === (b.dataset.v || ''))));
    };
    if (animate) vt(run); else run();
    syncUrl();
    dispatchEvent(new Event('ck-layout'));
  };

  chips.forEach((b) => b.addEventListener('click', () => {
    state[b.dataset.f!] = b.dataset.v || '';
    track('filter', { filter: b.dataset.f!, value: b.dataset.v || 'all' });
    apply();
  }));
  let timer = 0;
  input.addEventListener('input', () => {
    state.q = input.value;
    clearTimeout(timer);
    timer = window.setTimeout(() => apply(), 120);
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { input.value = ''; state.q = ''; apply(); } });
  clears.forEach((b) => b.addEventListener('click', () => {
    Object.keys(state).forEach((k) => (state[k] = ''));
    input.value = '';
    apply();
  }));
  // stan z adresu (np. /materialy/?tag=bark albo ?temat=palce)
  try {
    const sp = new URLSearchParams(location.search);
    let any = false;
    Object.entries(urlKey).forEach(([k, p]) => { const v = sp.get(p); if (v) { state[k] = v; any = true; } });
    if (state.q) input.value = state.q;
    if (any) apply(false);
  } catch {}
}

/* ---------- podstrona materiału ---------- */
const art = $('[data-mat]');
if (art) {
  const slug = art.dataset.mat!;
  // kliknięcie w film albo PDF zalicza materiał; tekst (plan, materiał dla pacjentów) zalicza się po doczytaniu do końca
  $$('[data-mark-seen]', art).forEach((a) => a.addEventListener('click', () => mark(slug)));
  const paper = $('[data-article]', art);
  if (paper && art.dataset.kind !== 'film') {
    const end = document.createElement('i');
    end.setAttribute('aria-hidden', 'true');
    paper.append(end);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mark(slug); io.disconnect(); } });
    io.observe(end);
  }

  // spis treści: na komputerze stale otwarty, na telefonie rozwijany; podświetla bieżącą sekcję
  const toc = $<HTMLDetailsElement>('[data-toc]');
  const wide = matchMedia('(min-width: 1000px)');
  const setToc = () => { if (toc) toc.open = wide.matches; };
  setToc();
  wide.addEventListener('change', setToc);
  const links = $$('[data-toc-link]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-on', l.dataset.tocLink === en.target.id));
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  links.forEach((l) => { const s = document.getElementById(l.dataset.tocLink!); if (s) spy.observe(s); });
  toc?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a') && !wide.matches) toc.open = false; });
}
