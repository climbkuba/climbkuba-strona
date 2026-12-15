// Warstwa ruchu i interakcji: Lenis (płynny scroll) + GSAP (ScrollTrigger, SplitText).
// Zasady: treść jest widoczna bez JS; przy prefers-reduced-motion nie ma ruchu, zostaje sama interakcja.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const wide = matchMedia('(min-width: 900px)');
const $ = <T extends HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

(window as any).__motion = true;

let lenis: Lenis | null = null;
let refreshTimer = 0;
const refreshSoon = (ms = 380) => {
  clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), ms);
};

/* ------------------------------------------------------------------ */
/* 1. Interakcje (działają także bez animacji)                         */
/* ------------------------------------------------------------------ */

// Skąd przyszedł odwiedzający: parametr ?zrodlo= z adresu strony, a gdy go nie ma: "strona"
(window as any).__zrodlo = () => {
  let z = '';
  try { z = new URLSearchParams(location.search).get('zrodlo') || sessionStorage.getItem('ck-zrodlo') || ''; } catch {}
  z = z.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  return z || 'strona';
};
// Znacznik źródła (?zrodlo=instagram) – zapamiętany dla formularza Tally.
try {
  const z = new URLSearchParams(location.search).get('zrodlo');
  if (z) sessionStorage.setItem('ck-zrodlo', z);
} catch {}
// Link "Otwórz formularz w nowej karcie" dostaje ten sam parametr zrodlo co osadzony formularz
$$('a[href^="https://tally.so/r/"]').forEach((a) => {
  const u = new URL((a as HTMLAnchorElement).href);
  u.searchParams.set('zrodlo', (window as any).__zrodlo());
  (a as HTMLAnchorElement).href = u.href;
});

// Segmenty z przesuwaną pigułką
function placePill(seg: HTMLElement) {
  const on = $('[aria-pressed="true"]', seg);
  const pill = $('.seg__pill', seg);
  if (!on || !pill || !on.offsetWidth) return;
  pill.style.width = on.offsetWidth + 'px';
  pill.style.transform = `translateX(${on.offsetLeft}px)`;
}
const placeAllPills = () => $$('.seg').forEach(placePill);

// Tryb oferty: stacjonarnie / online (dwie wersje tekstów z PDF-ów właściciela)
function setMode(mode: string, byUser = false) {
  root.dataset.mode = mode;
  $$('[data-mode-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
  try { sessionStorage.setItem('ck-mode', mode); } catch {}
  requestAnimationFrame(() => {
    placeAllPills();
    if (byUser) refreshSoon(60);
  });
}
// Po kliknięciu przełącznika zmienia się treść nad nim (inne nagłówki, karty), więc strona by „skakała”.
// Pilnujemy, żeby kliknięty przycisk został dokładnie w tym samym miejscu na ekranie.
function keepPlace(el: HTMLElement, top: number) {
  const d = el.getBoundingClientRect().top - top;
  if (Math.abs(d) < 1) return;
  const y = window.scrollY + d;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}
$$('[data-mode-btn]').forEach((b) => b.addEventListener('click', () => {
  const top = b.getBoundingClientRect().top;
  setMode(b.dataset.modeBtn!, true);
  keepPlace(b, top);
  requestAnimationFrame(() => keepPlace(b, top));
  setTimeout(() => keepPlace(b, top), 150);
}));
if ($('[data-mode-btn]')) setMode(root.dataset.mode || 'stat');
addEventListener('resize', placeAllPills);
document.fonts?.ready.then(placeAllPills);

// FAQ
$$('.faq__q').forEach((btn) =>
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    refreshSoon(520);
  }),
);

// Menu mobilne
const burger = $('#burger');
const sheet = $('#sheet');
function setMenu(open: boolean) {
  root.classList.toggle('menu-open', open);
  burger?.setAttribute('aria-expanded', String(open));
  sheet?.setAttribute('aria-hidden', String(!open));
  if (open) lenis?.stop(); else lenis?.start();
}
burger?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
sheet?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Kotwice: przewijamy do treści sekcji (pod pływającym paskiem), a nie do jej pustego górnego marginesu
const anchorY = (target: HTMLElement) => {
  const pad = target.tagName === 'SECTION' ? parseFloat(getComputedStyle(target).paddingTop) || 0 : 0;
  return Math.max(0, Math.round(target.getBoundingClientRect().top + scrollY + Math.max(0, pad - 24) - 100));
};
function goTo(target: HTMLElement, immediate = false) {
  if (lenis && !immediate) {
    lenis.scrollTo(anchorY(target), {
      duration: 1.3,
      // strona mogła zmienić wysokość w trakcie przewijania: dociągnij do właściwego miejsca
      onComplete: () => { if (Math.abs(anchorY(target) - scrollY) > 6) lenis!.scrollTo(anchorY(target), { duration: 0.5 }); },
    });
  } else if (lenis) lenis.scrollTo(anchorY(target), { immediate: true, force: true });
  else scrollTo({ top: anchorY(target), behavior: immediate || reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.getAttribute('aria-disabled') === 'true') return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || url.hash.length < 2) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  goTo(target);
  history.replaceState(null, '', url.hash);
});
// Przycisk „wstecz” (i odświeżenie): wracamy dokładnie w to samo miejsce strony.
// Pozycja jest zapamiętywana w przeglądarce (sessionStorage) osobno dla każdego adresu razem z filtrami.
const posKey = () => 'ck-pos:' + location.pathname + location.search;
const savePos = () => { try { sessionStorage.setItem(posKey(), String(Math.round(scrollY))); } catch {} };
addEventListener('pagehide', savePos);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') savePos(); });
document.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a[href]')) savePos(); }, true);
let backY = -1;
try {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav && (nav.type === 'back_forward' || nav.type === 'reload')) {
    const v = sessionStorage.getItem(posKey());
    if (v !== null) backY = Number(v);
  }
} catch {}
if (backY >= 0) {
  let touched = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
  const restore = () => {
    if (touched || Math.abs(scrollY - backY) < 2) return;
    if (lenis) lenis.scrollTo(backY, { immediate: true, force: true }); else scrollTo(0, backY);
  };
  // po wczytaniu wszystkich skryptów (filtry katalogu są już ustawione z adresu), a potem po ułożeniu strony
  document.addEventListener('DOMContentLoaded', restore);
  if (document.readyState !== 'loading') queueMicrotask(restore);
  addEventListener('load', () => { restore(); setTimeout(restore, 300); setTimeout(restore, 900); });
}
// Strona przywrócona z pamięci przeglądarki (wstecz/dalej): zamknij menu, jeśli zostało otwarte
addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) { setMenu(false); ScrollTrigger.refresh(); } });

// Wejście z innej strony od razu do sekcji (np. /fizjoterapia/#poznaj): poprawiamy pozycję, gdy strona się ułoży
if (backY < 0 && location.hash.length > 1) {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) {
    let touched = false;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
    const fix = () => { if (!touched) goTo(el, true); };
    addEventListener('load', () => { fix(); setTimeout(fix, 400); setTimeout(fix, 1300); });
    document.fonts?.ready.then(fix);
    addEventListener('ck-layout', () => setTimeout(fix, 500));
  }
}

// Osadzenia wczytane po zgodzie zmieniają wysokość strony
addEventListener('ck-layout', () => refreshSoon(400));

// Opinie wideo: film pobiera się i startuje dopiero po kliknięciu miniatury; naraz gra tylko jeden
$$('[data-vop]').forEach((box) => {
  const video = $<HTMLVideoElement>('video', box);
  const btn = $('.vop__play', box);
  if (!video || !btn) return;
  video.controls = false;
  btn.addEventListener('click', () => {
    $$<HTMLVideoElement>('[data-vop] video').forEach((v) => { if (v !== video) v.pause(); });
    box.classList.add('is-on');
    video.controls = true;
    video.play().catch(() => {});
  });
  video.addEventListener('play', () => $$<HTMLVideoElement>('[data-vop] video').forEach((v) => { if (v !== video) v.pause(); }));
});

// Krótkie zapętlone filmy bez dźwięku (strona /o-mnie): grają tylko wtedy, gdy są widoczne na ekranie.
// Przy „ogranicz ruch” nie startują wcale i zostają jako zdjęcie (klatka-plakat).
const loops = $$<HTMLVideoElement>('video[data-loop]');
if (loops.length && !reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const v = en.target as HTMLVideoElement;
      if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src!; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  loops.forEach((v) => io.observe(v));
}

// Oś czasu (strona /o-mnie): linia rysuje się razem z przewijaniem, a punkty etapów zapalają się po kolei
$$('[data-tl]').forEach((tl) => {
  const stages = $$('[data-stage]', tl);
  const fill = $('.tl__fill', tl);
  // wysokość linii ustawiamy wprost w pikselach (pewniejsze niż zmienna CSS) i w każdej klatce przewijania
  const draw = (px: number) => { if (fill) fill.style.height = Math.round(px) + 'px'; };
  const update = () => {
    const r = tl.getBoundingClientRect();
    const mark = innerHeight * 0.6;
    draw(Math.min(r.height - 8, Math.max(0, mark - r.top - 8)));
    stages.forEach((s) => s.classList.toggle('is-on', s.getBoundingClientRect().top + 14 < mark));
  };
  if (reduced) { if (fill) fill.style.height = '100%'; stages.forEach((s) => s.classList.add('is-on')); return; }
  tl.classList.add('is-live');
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('load', update);
  lenis?.on('scroll', update);
  ScrollTrigger.create({ trigger: tl, start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: update });
  update();
});

// Rozwijana reszta listy (certyfikaty)
$$('[data-more]').forEach((btn) =>
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.more!)?.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    refreshSoon(760);
  }),
);

// Certyfikaty: podgląd skanu. Mysz: miniatura przy kursorze; dotyk i klik: okno z obrazkiem.
// Obrazek pobiera się dopiero przy pierwszym najechaniu albo dotknięciu.
$$('[data-certs]').forEach((box) => {
  const dlg = document.getElementById('cert-box') as HTMLDialogElement | null;
  const big = dlg ? dlg.querySelector('img') : null;
  let peek: HTMLElement | null = null;
  let peekImg: HTMLImageElement | null = null;
  const row = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>('li[data-cert]');
  const close = () => { if (dlg?.open) dlg.close(); };
  box.addEventListener('click', (e) => {
    const li = row(e);
    if (!li || !dlg || !big) return;
    big.src = li.dataset.cert!;
    big.alt = li.querySelector('b')?.textContent || '';
    peek?.classList.remove('is-on');
    dlg.showModal();
    lenis?.stop();
  });
  dlg?.addEventListener('click', (e) => { if (e.target !== big) close(); });
  dlg?.addEventListener('close', () => lenis?.start());
  // gest: przeciągnięcie obrazka w dół albo w górę zamyka okno
  let y0 = 0, dy = 0, drag = false;
  big?.addEventListener('pointerdown', (e) => { drag = true; y0 = e.clientY; dy = 0; big.setPointerCapture(e.pointerId); big.style.transition = 'none'; });
  big?.addEventListener('pointermove', (e) => {
    if (!drag) return;
    dy = e.clientY - y0;
    big.style.transform = `translateY(${dy}px)`;
    big.style.opacity = String(Math.max(0.3, 1 - Math.abs(dy) / 320));
  });
  const end = () => {
    if (!drag || !big) return;
    drag = false;
    big.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1),opacity .4s';
    big.style.transform = '';
    big.style.opacity = '';
    if (Math.abs(dy) > 90) close();
  };
  big?.addEventListener('pointerup', end);
  big?.addEventListener('pointercancel', end);
  if (!fine) return;
  const place = (e: PointerEvent) => {
    if (!peek) return;
    const w = peek.offsetWidth, h = peek.offsetHeight || 240;
    const x = Math.min(innerWidth - w - 16, Math.max(16, e.clientX - w - 28));
    const y = Math.min(innerHeight - h - 16, Math.max(16, e.clientY - h / 2));
    peek.style.transform = `translate3d(${x}px,${y}px,0)`;
  };
  box.addEventListener('pointermove', (e) => {
    const li = row(e);
    if (!li) { peek?.classList.remove('is-on'); return; }
    if (!peek) {
      peek = document.createElement('div');
      peek.className = 'certpeek';
      peekImg = document.createElement('img');
      peekImg.alt = '';
      peek.append(peekImg);
      document.body.append(peek);
    }
    if (peekImg!.dataset.for !== li.dataset.cert) { peekImg!.src = li.dataset.cert!; peekImg!.dataset.for = li.dataset.cert!; }
    place(e);
    peek.classList.add('is-on');
  });
  box.addEventListener('pointerleave', () => peek?.classList.remove('is-on'));
  addEventListener('scroll', () => peek?.classList.remove('is-on'), { passive: true });
});

// Rozwijana informacja (wizyta online): zamyka się sama, gdy przewiniesz dalej
$$('[data-autoclose]').forEach((box) => {
  const btn = $('.faq__q', box);
  if (!btn) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting || btn.getAttribute('aria-expanded') !== 'true') return;
    const above = e.boundingClientRect.bottom < 0;
    const h0 = box.offsetHeight;
    const panel = $('.faq__a', box);
    if (panel) panel.style.transition = 'none';
    btn.setAttribute('aria-expanded', 'false');
    const d = h0 - box.offsetHeight;
    if (above && d > 0) {
      if (lenis) lenis.scrollTo(scrollY - d, { immediate: true, force: true });
      else scrollBy(0, -d);
    }
    requestAnimationFrame(() => { if (panel) panel.style.transition = ''; });
    refreshSoon(100);
  }).observe(box);
});

// Przykładowe jednostki treningowe: na start wszystkie zwinięte, kliknięcie rozwija wybraną (drugie kliknięcie zwija)
$$('[data-sess]').forEach((box) => {
  const tabs = $$('[role="tab"]', box);
  const panels = $$('[role="tabpanel"]', box);
  const pill = $('.sess__pill', box);
  const body = $('.sess__body', box);
  let cur = -1;
  const place = () => {
    if (!pill) return;
    const on = tabs[cur];
    pill.style.opacity = on ? '1' : '0';
    if (!on || !on.offsetWidth) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.height = on.offsetHeight + 'px';
    pill.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`;
  };
  const show = (i: number, focus = false) => {
    const h0 = body ? body.offsetHeight : 0;
    cur = i === cur ? -1 : i;
    box.classList.toggle('is-open', cur >= 0);
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.setAttribute('aria-expanded', String(k === cur)); });
    panels.forEach((p, k) => p.classList.toggle('is-on', k === cur));
    if (focus) tabs[i].focus();
    place();
    if (!reduced && body) {
      const h1 = body.offsetHeight;
      gsap.fromTo(body, { height: h0 }, { height: h1, duration: 0.7, ease: 'expo.out', overwrite: true, onComplete: () => gsap.set(body, { clearProps: 'height' }) });
      const panel = panels[cur];
      if (panel) {
        gsap.fromTo($$('.sess__title,.sess__intro,.sess__head', panel), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05, overwrite: true, clearProps: 'opacity,transform' });
        gsap.fromTo($$('.ex', panel), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, delay: 0.1, overwrite: true, clearProps: 'opacity,transform' });
        gsap.fromTo($$('.ex__n', panel), { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(1.8)', stagger: 0.06, delay: 0.16, overwrite: true, clearProps: 'transform' });
      }
    }
    refreshSoon(760);
  };
  tabs.forEach((t, i) => {
    t.tabIndex = 0;
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      tabs[(i + d + tabs.length) % tabs.length].focus();
    });
  });
  // Na dole otwartej rozpiski: przejście do innej albo zwinięcie, bez ręcznego przewijania na górę
  $$('[data-sess-go]', box).forEach((b) => b.addEventListener('click', () => { show(Number(b.dataset.sessGo)); goTo(box); }));
  $$('[data-sess-close]', box).forEach((b) => b.addEventListener('click', () => { const k = cur; if (k >= 0) show(k); goTo(box); }));
  place();
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
});

// Linie rysowane ze scrollem: ścieżka przeliczona na piksele elementu, żeby rysowała się równo do samego końca
function fitPaths(svg: SVGSVGElement) {
  const vb = (svg.dataset.vb || svg.getAttribute('viewBox') || '0 0 100 100').split(/\s+/).map(Number);
  svg.dataset.vb = vb.join(' ');
  const w = svg.clientWidth, h = svg.clientHeight;
  if (!w || !h) return;
  const sx = w / vb[2], sy = h / vb[3];
  svg.querySelectorAll('path').forEach((path) => {
    const d0 = path.dataset.d || path.getAttribute('d') || '';
    path.dataset.d = d0;
    let k = 0;
    path.setAttribute('d', d0.replace(/-?\d*\.?\d+/g, (n) => (parseFloat(n) * (k++ % 2 ? sy : sx)).toFixed(1)));
  });
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.classList.add('is-fit');
}
$$('.knot svg, svg.load__line').forEach((el) => {
  const svg = el as unknown as SVGSVGElement;
  fitPaths(svg);
  new ResizeObserver(() => fitPaths(svg)).observe(svg);
});

// Opinie z Facebooka: karuzela z jedną opinią na środku, strzałkami, licznikiem i rozwijaniem długich opinii
$$('[data-fbwall]').forEach((wall) => {
  const rail = $('.fbwall__list', wall);
  const items = $$('.fbwall__item', wall);
  const count = $('.fbwall__count b', wall);
  const bar = $('.fbwall__bar i', wall);
  if (!rail || !items.length) return;
  let cur = -1, raf = 0;
  const update = () => {
    raf = 0;
    if (!rail.offsetWidth) return;
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0, dist = Infinity;
    items.forEach((it, i) => {
      const d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    if (best === cur) return;
    cur = best;
    items.forEach((it, i) => it.classList.toggle('is-on', i === cur));
    if (count) count.textContent = String(cur + 1).padStart(2, '0');
    if (bar) bar.style.transform = `scaleX(${(cur + 1) / items.length})`;
    $$('[data-fb-go]', wall).forEach((b) => ((b as HTMLButtonElement).disabled = b.dataset.fbGo === '-1' ? cur === 0 : cur === items.length - 1));
  };
  let timer = 0;
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); clearTimeout(timer); timer = window.setTimeout(update, 140); };
  rail.addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  const go = (i: number) => {
    const it = items[Math.max(0, Math.min(items.length - 1, i))];
    rail.scrollTo({ left: it.offsetLeft + it.offsetWidth / 2 - rail.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  };
  $$('[data-fb-go]', wall).forEach((b) => b.addEventListener('click', () => { if (cur < 0) update(); go(cur + Number(b.dataset.fbGo)); }));
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });
  // długie opinie są przycięte; przycisk ze strzałką rozwija całość
  items.forEach((it) => {
    const inner = $('.fbwall__clip', it);
    const more = $('.fbwall__more', it);
    if (!inner || !more) return;
    const check = () => it.classList.toggle('is-long', inner.scrollHeight > inner.clientHeight + 8 || it.classList.contains('is-full'));
    new ResizeObserver(check).observe(inner.firstElementChild || inner);
    more.addEventListener('click', () => {
      const full = it.classList.toggle('is-full');
      more.setAttribute('aria-expanded', String(full));
      refreshSoon(500);
    });
  });
  // wejście: karty wjeżdżają z boku, gdy karuzela pojawi się na ekranie
  let entered = false;
  const enter = () => {
    if (entered || !rail.offsetWidth) return;
    entered = true;
    update();
    if (reduced) return;
    gsap.fromTo(items, { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.07, clearProps: 'transform,opacity' });
  };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) enter(); }, { rootMargin: '0px 0px -12% 0px' });
  io.observe(wall);

  // Karuzela płynie sama (powoli w bok, na końcu zawraca). Zatrzymuje się pod kursorem, przy dotyku i po kliknięciu strzałki.
  if (!reduced) {
    const SPEED = 34; // pikseli na sekundę
    let dir = 1, pos = 0, last = 0, hold = 0, hover = false, visible = false, running = false, stopped = false;
    const pause = (ms: number) => { hold = performance.now() + ms; };
    const setRun = (on: boolean) => {
      if (on === running) return;
      running = on;
      rail.classList.toggle('is-auto', on);
      if (on) pos = rail.scrollLeft;
    };
    const tick = (t: number) => {
      requestAnimationFrame(tick);
      const dt = Math.min(64, t - last);
      last = t;
      const max = rail.scrollWidth - rail.clientWidth;
      const on = visible && entered && !hover && !stopped && t > hold && max > 0 && !document.hidden;
      setRun(on);
      if (!on) return;
      pos += (dir * SPEED * dt) / 1000;
      if (pos >= max) { pos = max; dir = -1; pause(1400); }
      else if (pos <= 0) { pos = 0; dir = 1; pause(1400); }
      rail.scrollLeft = pos;
    };
    requestAnimationFrame(tick);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 }).observe(rail);
    if (fine) {
      wall.addEventListener('pointerenter', () => { hover = true; });
      wall.addEventListener('pointerleave', () => { hover = false; pause(600); });
    }
    rail.addEventListener('touchstart', () => pause(7000), { passive: true });
    rail.addEventListener('touchmove', () => pause(7000), { passive: true });
    rail.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pause(5000); }, { passive: true });
    rail.addEventListener('focusin', () => pause(9000));
    $$('[data-fb-go]', wall).forEach((b) => b.addEventListener('click', () => pause(8000)));
    // przycisk pauzy: zatrzymuje karuzelę na stałe, drugie kliknięcie ją wznawia
    const pauseBtn = $('[data-fb-pause]', wall);
    pauseBtn?.addEventListener('click', () => {
      stopped = !stopped;
      pauseBtn.setAttribute('aria-pressed', String(stopped));
      pauseBtn.setAttribute('aria-label', stopped ? 'Wznów przewijanie opinii' : 'Zatrzymaj przewijanie opinii');
    });
  }
  addEventListener('ck-layout', () => { cur = -1; update(); setTimeout(() => { const r = wall.getBoundingClientRect(); if (r.top < innerHeight * 0.88 && r.bottom > 0) enter(); }, 60); });
  setTimeout(update, 0);
});

// Delikatne światło na krawędzi karty pod kursorem (tylko mysz)
if (fine) {
  $$('.glow').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${e.clientX - r.left}px`);
      el.style.setProperty('--gy', `${e.clientY - r.top}px`);
    }),
  );
}

// Strona główna: szklana soczewka i świetlny ślad za kursorem (tylko mysz, tylko z ruchem)
function initCursor() {
  const zone = $('.fork__doors');
  if (!zone || !fine || reduced) return;
  const cv = document.createElement('canvas');
  cv.className = 'trail';
  const lens = document.createElement('span');
  lens.className = 'lens';
  lens.innerHTML = '<i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>';
  zone.append(cv, lens);
  root.classList.add('has-lens');
  const ctx = cv.getContext('2d')!;
  const LIFE = 620;
  let pts: { x: number; y: number; t: number }[] = [];
  let rgb = '5,162,225';
  let tx = 0, ty = 0, lx = 0, ly = 0;
  let inside = false, running = false, w = 0, h = 0;
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    w = zone.clientWidth; h = zone.clientHeight;
    cv.width = w * d; cv.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  size();
  new ResizeObserver(size).observe(zone);
  const frame = () => {
    const now = performance.now();
    pts = pts.filter((p) => now - p.t < LIFE);
    lx += (tx - lx) * 0.2; ly += (ty - ly) * 0.2;
    lens.style.transform = `translate3d(${lx}px,${ly}px,0)`;
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = `rgba(${rgb},.9)`; ctx.shadowBlur = 14;
    for (let i = 2; i < pts.length; i++) {
      const a = pts[i - 2], b = pts[i - 1], c = pts[i];
      const k = 1 - (now - b.t) / LIFE;
      ctx.beginPath();
      ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
      ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
      ctx.lineWidth = 1 + 5 * k * k;
      ctx.strokeStyle = `rgba(${rgb},${0.85 * k})`;
      ctx.stroke();
    }
    const settled = Math.abs(tx - lx) + Math.abs(ty - ly) < 0.3;
    if (pts.length || !settled) requestAnimationFrame(frame);
    else running = false;
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  zone.addEventListener('pointermove', (e) => {
    const r = zone.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top;
    if (!inside) { inside = true; lx = tx; ly = ty; lens.classList.add('is-on'); }
    const door = (e.target as HTMLElement).closest<HTMLElement>('.door');
    rgb = door?.classList.contains('door--trening') ? '238,114,43' : '5,162,225';
    lens.style.setProperty('--lens', rgb);
    lens.classList.toggle('is-on', !!door);
    pts.push({ x: tx, y: ty, t: performance.now() });
    if (pts.length > 60) pts.shift();
    kick();
  });
  zone.addEventListener('pointerleave', () => { inside = false; lens.classList.remove('is-on'); });
  zone.addEventListener('pointerdown', () => lens.classList.add('is-down'));
  addEventListener('pointerup', () => lens.classList.remove('is-down'));
}
initCursor();

/* ------------------------------------------------------------------ */
/* 2. Ruch                                                             */
/* ------------------------------------------------------------------ */

if (reduced) {
  root.classList.add('reduced');
} else {
  initMotion();
}

function initMotion() {
  // Podstrony: bez wjeżdżania sekcji. Zostaje tylko wejście hero i animacje, które same niosą treść (12 tygodni, liczniki cen).
  if (!document.body.classList.contains('t-home')) {
    const calm = ['data-reveal', 'data-split', 'data-scrub', 'data-list', 'data-parallax', 'data-drift', 'data-h-split', 'data-h-fade', 'data-h-rule', 'data-h-img'];
    // zostaje: przekreślenia „stawiam na … zamiast …” rysują się przy przewijaniu
    calm.forEach((a) => document.querySelectorAll(`[${a}]`).forEach((el) => { if (!el.matches('.swap')) el.removeAttribute(a); }));
  }

  // Płynny scroll
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  (window as any).__lenis = lenis;
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Lampa studia: dwa światła wędrują po tle razem ze scrollem
  const la = $('.lamp__a');
  const lb = $('.lamp__b');
  if (la && lb) {
    const st = { start: 0, end: 'max', scrub: 1.2 };
    gsap.fromTo(la, { xPercent: 0, yPercent: 0 }, { xPercent: -46, yPercent: 38, ease: 'none', scrollTrigger: st });
    gsap.fromTo(lb, { xPercent: 0, yPercent: 0 }, { xPercent: 52, yPercent: -44, ease: 'none', scrollTrigger: st });
  }

  /* ---------- wejście hero ---------- */
  $$('[data-hero]').forEach((hero) => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
    $$('[data-h-img]', hero).forEach((f, i) => {
      tl.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, i * 0.14);
      const im = $('img', f);
      if (im) tl.fromTo(im, { scale: 1.32 }, { scale: 1, duration: 2.1 }, i * 0.14);
    });
    $$('[data-h-bg]', hero).forEach((im) => tl.fromTo(im, { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.2 }, 0));
    $$('[data-h-split]', hero).forEach((h, i) => {
      SplitText.create(h, {
        type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 118, duration: 1.25, ease: 'expo.out', stagger: 0.09, delay: 0.42 + i * 0.16 }),
      });
    });
    const rule = $$('[data-h-rule]', hero);
    if (rule.length) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1, transformOrigin: '0 50%' }, 0.9);
    const fades = $$('[data-h-fade]', hero);
    if (fades.length) tl.fromTo(fades, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, 0.75);
    gsap.set(hero, { autoAlpha: 1 });
  });

  // Nawigacja wjeżdża z góry
  gsap.from('.nav__bar', { yPercent: -160, duration: 1.2, ease: 'expo.out', delay: 0.25 });

  // Tło hero odpływa przy scrollu
  $$('[data-parallax-hero]').forEach((el) => {
    const hero = el.closest('section') || el;
    gsap.to(el, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  });
  $$('[data-hero-out]').forEach((el) => {
    const hero = el.closest('section') || el;
    gsap.to(el, { yPercent: -10, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 20%', scrub: true } });
  });

  /* ---------- nagłówki: linie wyjeżdżają spod maski ---------- */
  $$('[data-split]').forEach((h) => {
    let seen = false;
    let tween: gsap.core.Tween | null = null;
    SplitText.create(h, {
      type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
      onSplit: (self) => {
        tween = gsap.from(self.lines, { yPercent: 118, duration: 1.15, ease: 'expo.out', stagger: 0.09, paused: true });
        if (seen) tween.progress(1);
        return tween;
      },
    });
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen = true;
      tween?.play();
      o.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    o.observe(h);
  });

  /* ---------- tekst odsłaniany słowo po słowie ---------- */
  $$('[data-scrub]').forEach((el) => {
    // aria: 'none' = zdanie zostaje zwykłym tekstem dla czytników ekranu (bez aria-label na akapicie)
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w', aria: 'none' });
    gsap.fromTo(split.words, { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 84%', end: 'bottom 58%', scrub: 0.4 },
    });
  });

  /* ---------- wejścia elementów ---------- */
  const io = new IntersectionObserver((entries) => {
    const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
    if (!shown.length) return;
    shown.forEach((el) => io.unobserve(el));
    const lines = shown.filter((el) => el.dataset.reveal === 'line');
    const ups = shown.filter((el) => el.dataset.reveal !== 'line');
    if (ups.length) {
      ups.forEach((el) => el.classList.add('is-in'));
      gsap.to(ups, {
        opacity: 1, x: 0, y: 0, scale: 1, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true,
        // po animacji element przestaje być "ukryty" w CSS, dopiero wtedy zdejmujemy style inline (bez przeskoku)
        onComplete: () => ups.forEach((el) => { el.classList.add('is-done'); gsap.set(el, { clearProps: 'opacity,transform' }); }),
      });
    }
    if (lines.length) gsap.to(lines, { scaleX: 1, duration: 1.2, ease: 'expo.out', stagger: 0.07 });
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.01 });
  $$('[data-reveal]').forEach((el) => { if (el.dataset.reveal !== 'clip') io.observe(el); });

  // Odsłanianie zdjęć: wyzwalane pozycją. Działa też, gdy strona otworzy się już przewinięta poniżej zdjęcia.
  $$('[data-reveal="clip"]').forEach((el) => {
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
      const im = $('img', el);
      if (im) gsap.fromTo(im, { scale: 1.3 }, { scale: 1, duration: 1.9, ease: 'expo.out' });
    };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', end: 'max',
      onEnter: show, onUpdate: show,
      onRefresh: (self) => { if (self.progress > 0 || self.isActive) show(); },
    });
  });

  /* ---------- listy: pozycje wchodzą kaskadą, jedna po drugiej ---------- */
  $$('[data-list]').forEach((list) => {
    const kids = Array.from(list.children) as HTMLElement[];
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      list.classList.add('is-in');
      gsap.to(kids, {
        opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09,
        onComplete: () => { list.classList.add('is-done'); gsap.set(kids, { clearProps: 'opacity,transform' }); },
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    o.observe(list);
  });

  /* ---------- grafika "poukładanie procesu": chaos układa się w progresję ---------- */
  $$('[data-load]').forEach((el) => {
    el.style.setProperty('--p', '0');
    ScrollTrigger.create({
      trigger: el, start: 'top 82%', end: 'center 42%', scrub: 0.6,
      onUpdate: (self) => el.style.setProperty('--p', self.progress.toFixed(3)),
    });
  });

  /* ---------- paralaksa zdjęć w ramkach ---------- */
  $$('[data-parallax]').forEach((frame) => {
    const im = $('img', frame);
    if (!im) return;
    const p = parseFloat(frame.dataset.parallax || '6');
    gsap.fromTo(im, { yPercent: -p }, { yPercent: p, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Kolumny dryfujące z różną prędkością (tylko szeroki ekran)
  if (wide.matches) {
    $$('[data-drift]').forEach((el) => {
      const d = parseFloat(el.dataset.drift || '40');
      gsap.fromTo(el, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- liczniki ---------- */
  const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count!);
    const o = { v: 0 };
    el.textContent = '0';
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      gsap.to(o, { v: end, duration: 1.8, ease: 'expo.out', onUpdate: () => (el.textContent = fmt(o.v)) });
    }, { rootMargin: '0px 0px -10% 0px' });
    obs.observe(el);
  });

  /* ---------- karty układające się w stos ---------- */
  $$('.stack').forEach((stack) => {
    const items = $$('.stack__item', stack);
    items.forEach((item, i) => {
      const next = items[i + 1];
      const inner = item.firstElementChild as HTMLElement | null;
      if (!next || !inner) return;
      gsap.to(inner, {
        scale: 0.93, opacity: 0.42, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 92%', end: 'top 22%', scrub: true },
      });
    });
  });

  /* ---------- oś czasu: linia rysuje się ze scrollem, licznik tygodni ---------- */
  // (oś na /o-mnie ma własny skrypt wyżej: [data-tl], więc tu jej nie ruszamy)
  $$('.tl:not([data-tl])').forEach((tl) => {
    const fill = $('.tl__fill', tl);
    const steps = $$('.tl__step', tl);
    const scope = tl.closest('section') || document;
    const dials = $$('[data-week]', scope);
    const cells = $$('[data-week-cell]', scope);
    let bounds: number[] = [];
    const measure = () => { bounds = steps.map((s) => s.offsetTop / Math.max(1, tl.offsetHeight)); };
    measure();
    const hasWeeks = tl.dataset.weeks === 'true';
    const paint = (p: number) => {
        if (fill) gsap.set(fill, { scaleY: p });
        let idx = 0;
        steps.forEach((s, i) => {
          const on = p > 0 && p >= bounds[i] - 0.002;
          s.classList.toggle('is-on', on);
          if (on) idx = i;
        });
        if (!hasWeeks) return;
        const from = bounds[idx];
        const to = bounds[idx + 1] ?? 1;
        const q = Math.min(1, Math.max(0, (p - from) / Math.max(0.0001, to - from)));
        const week = p <= 0 ? 0 : idx === 0 ? 0 : Math.min(12, (idx - 1) * 4 + Math.max(1, Math.ceil(q * 4)));
        dials.forEach((d) => (d.textContent = String(week).padStart(2, '0')));
        cells.forEach((c, i) => c.classList.toggle('is-on', i % 12 < week));
    };
    ScrollTrigger.create({
      trigger: tl, start: 'top 58%', end: 'bottom 58%', scrub: true,
      // stan ustawiany także od razu po wczytaniu i po każdej zmianie układu, nie dopiero przy pierwszym ruchu
      onRefresh: (self) => { measure(); paint(self.progress); },
      onUpdate: (self) => paint(self.progress),
    });
  });

  // Przewijanie palcem (bez Lenisa): odświeżaj animacje zależne od pozycji przy każdym zdarzeniu przewijania
  addEventListener('scroll', () => ScrollTrigger.update(), { passive: true });

  addEventListener('load', () => refreshSoon(200));
  document.fonts?.ready.then(() => refreshSoon(100));
}
