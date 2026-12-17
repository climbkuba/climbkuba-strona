// Baner cookies (biblioteka vanilla-cookieconsent, MIT). Wybór zapisuje się tylko w przeglądarce odwiedzającego.
// Dwie zgody (okno „Ustawienia”): embeds = osadzenia (Facebook, kalendarz Google, formularz Tally, filmy z YouTube),
// analytics = Google Analytics. „Akceptuję” włącza obie, „Odrzucam” żadnej. Po wycofaniu zgody na statystyki
// cookies Google Analytics (_ga) są usuwane, a strona przeładowuje się bez nich.
// Link "Ustawienia cookies" w stopce (data-cc="show-consentModal") otwiera baner ponownie.
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import * as CookieConsent from 'vanilla-cookieconsent';
import { cookies } from '../content/site';
import { SHOW_PRIVACY_POLICY, PRIVACY_PDF } from '../content/dokumenty';

// W banerze słowa „Polityce prywatności” stają się linkiem do PDF, gdy polityka jest włączona
const bannerText = SHOW_PRIVACY_POLICY
  ? cookies.text.replace('Polityce prywatności', `<a href="${PRIVACY_PDF}" target="_blank" rel="noopener">Polityce prywatności</a>`)
  : cookies.text;

const root = document.documentElement;

function loadFbSdk() {
  if (document.getElementById('fb-sdk')) return;
  const box = document.createElement('div');
  box.id = 'fb-root';
  document.body.prepend(box);
  (window as any).fbAsyncInit = () => {
    (window as any).FB?.Event?.subscribe('xfbml.render', () => dispatchEvent(new Event('ck-layout')));
  };
  const s = document.createElement('script');
  s.id = 'fb-sdk';
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://connect.facebook.net/pl_PL/sdk.js#xfbml=1&version=v21.0';
  document.body.append(s);
}

// Google Analytics (przez Google Tag Manager): ładuje się dopiero po zgodzie na statystyki.
// Kod od właściciela; zgoda obejmuje tylko statystyki, bez reklam.
const GTM_ID = 'GTM-MHZ7G96W';
function loadAnalytics() {
  if (document.getElementById('gtm-js')) return;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.id = 'gtm-js';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(s);
}

/* ---------- Źródło wejścia (?zrodlo=instagram) dla formularza Tally ----------
   Tylko po zgodzie na statystyki: wtedy parametr z adresu zapisuje się w pamięci sesji (ck-zrodlo)
   i trafia do formularza. Bez tej zgody nic nie jest zapisywane ani przekazywane do Tally,
   a po wycofaniu zgody zapis jest usuwany. */
const stats = () => CookieConsent.acceptedCategory('analytics');
function zrodlo(): string {
  if (!stats()) return '';
  let z = '';
  try {
    const q = new URLSearchParams(location.search).get('zrodlo');
    if (q) sessionStorage.setItem('ck-zrodlo', q);
    z = q || sessionStorage.getItem('ck-zrodlo') || '';
  } catch {}
  z = z.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  return z || 'strona';
}
// Link „Otwórz formularz w nowej karcie”: parametr zrodlo tylko przy zgodzie na statystyki
function tallyLinks() {
  const z = zrodlo();
  document.querySelectorAll<HTMLAnchorElement>('a[href^="https://tally.so/r/"]').forEach((a) => {
    const u = new URL(a.href);
    if (z) u.searchParams.set('zrodlo', z); else u.searchParams.delete('zrodlo');
    a.href = u.href;
  });
}

function loadEmbeds() {
  if (root.classList.contains('embeds-on')) return;
  root.classList.add('embeds-on');
  // Ramki (np. kalendarz Google): adres trafia do strony dopiero teraz
  document.querySelectorAll<HTMLElement>('[data-embed]').forEach((box) => {
    if (box.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.title = box.dataset.title || '';
    f.loading = 'lazy';
    if (box.dataset.embed === 'tally') {
      // Formularz Tally: do adresu dopisujemy źródło wejścia; skrypt Tally dopasowuje wysokość ramki do treści
      const u = new URL(box.dataset.src!);
      const z = zrodlo();
      if (z) u.searchParams.set('zrodlo', z); else u.searchParams.delete('zrodlo');
      f.loading = 'eager'; // formularz jest główną treścią podstrony: bez odraczania
      f.src = u.href; // adres od razu; skrypt Tally podłącza się do ramki i dopasowuje jej wysokość
      f.width = '100%';
      f.height = '600';
      box.append(f);
      const boot = () => { (window as any).Tally?.loadEmbeds(); };
      if ((window as any).Tally) boot();
      else if (!document.getElementById('tally-js')) {
        const sc = document.createElement('script');
        sc.id = 'tally-js';
        sc.async = true;
        sc.src = 'https://tally.so/widgets/embed.js';
        sc.onload = boot;
        document.body.append(sc);
      }
      // Tally podaje wysokość treści co do piksela i dolna krawędź przycisków bywa ucięta: dodajemy mały zapas
      let own = '';
      new MutationObserver(() => {
        const h = parseFloat(f.style.height);
        if (!h || f.style.height === own) return;
        own = `${Math.ceil(h) + 28}px`;
        f.style.height = own;
      }).observe(f, { attributes: true, attributeFilter: ['style'] });
      new ResizeObserver(() => dispatchEvent(new Event('ck-layout'))).observe(f);
      return;
    }
    f.src = box.dataset.src!;
    box.append(f);
  });
  // Posty z Facebooka: skrypt FB dopiero wtedy, gdy karuzela opinii zbliża się do ekranu
  if (document.querySelector('.fb-post') && !document.getElementById('fb-sdk')) {
    const walls = document.querySelectorAll('[data-fbwall]');
    if (walls.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        loadFbSdk();
      }, { rootMargin: '900px 0px' });
      walls.forEach((w) => io.observe(w));
    } else loadFbSdk();
  }
  dispatchEvent(new Event('ck-layout'));
}

/* ---------- Filmy z YouTube: odtwarzanie na miejscu ----------
   Elementy z data-yt (miniatury) to zwykłe linki do YouTube. Po kliknięciu, jeśli jest zgoda na cookies,
   w miejscu miniatury pojawia się odtwarzacz (youtube-nocookie.com) i film startuje. Bez zgody pokazujemy
   prośbę o zgodę i link do YouTube. */
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
let pendingYt: HTMLElement | null = null;

// Link zamieniamy na <div> o tych samych klasach (ramka odtwarzacza nie może być w środku linku)
function ytShell(a: HTMLElement) {
  const box = document.createElement('div');
  box.className = a.className;
  box.classList.add('yt-on');
  const st = a.getAttribute('style');
  if (st) box.setAttribute('style', st);
  ['ytId', 'ytStart', 'ytTitle', 'ytHref'].forEach((k) => { if (a.dataset[k] !== undefined) box.dataset[k] = a.dataset[k]; });
  box.dataset.ytId = a.dataset.yt || a.dataset.ytId || '';
  box.dataset.ytHref = (a as HTMLAnchorElement).href || a.dataset.ytHref || '';
  box.innerHTML = a.innerHTML;
  a.replaceWith(box);
  // w kafelkach z tytułem (rząd filmów) odtwarzacz wchodzi w miejsce miniatury, tytuł zostaje pod spodem
  return { box, stage: (box.querySelector('.yt__thumb') as HTMLElement) || box };
}

function ytPlay(a: HTMLElement) {
  const { box, stage } = a.classList.contains('yt-on') ? { box: a, stage: (a.querySelector('.yt__thumb') as HTMLElement) || a } : ytShell(a);
  const id = box.dataset.ytId!;
  const start = parseInt(box.dataset.ytStart || '0', 10);
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1${start ? `&start=${start}` : ''}`;
  f.title = box.dataset.ytTitle || 'Film na YouTube';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.className = 'yt-frame';
  if (stage === box) [...box.children].forEach((c) => c.remove());
  else stage.innerHTML = '';
  stage.append(f);
  dispatchEvent(new Event('ck-layout'));
}

function ytAsk(a: HTMLElement) {
  const { box, stage } = a.classList.contains('yt-on') ? { box: a, stage: (a.querySelector('.yt__thumb') as HTMLElement) || a } : ytShell(a);
  if (stage.querySelector('.yt-gate')) return;
  const v = cookies.blocked.video;
  const g = document.createElement('div');
  g.className = 'yt-gate';
  g.innerHTML = `<p>${esc(v.text)}</p><div class="yt-gate__act"><button class="btn btn--sm" type="button">${esc(v.btn)}</button><a class="gate__link" href="${esc(box.dataset.ytHref || '')}" target="_blank" rel="noopener">${esc(v.link)}</a></div>`;
  g.querySelector('button')!.addEventListener('click', () => {
    pendingYt = box;
    acceptEmbeds();
  });
  stage.append(g);
  g.querySelector('button')!.focus();
}

// Przyciski „Akceptuję i pokaż…” w miejscu zablokowanych elementów: włączają tylko zewnętrzne serwisy,
// a wcześniejsza decyzja o statystykach zostaje bez zmian.
function acceptEmbeds() {
  const prev = CookieConsent.validConsent() ? CookieConsent.getUserPreferences().acceptedCategories : [];
  CookieConsent.acceptCategory([...new Set([...prev, 'necessary', 'embeds'])]);
  CookieConsent.hide();
  CookieConsent.hidePreferences();
}
document.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('[data-accept-embeds]')) { e.preventDefault(); acceptEmbeds(); }
});

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLElement>('a[data-yt]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (CookieConsent.acceptedCategory('embeds')) ytPlay(a);
  else ytAsk(a);
});

function clearGa() {
  const w = window as any;
  if (typeof w.gtag === 'function') w.gtag('consent', 'update', { analytics_storage: 'denied' });
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga')).forEach((n) => {
    domains.forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`; });
  });
}

const sync = () => {
  let reload = false;
  if (CookieConsent.acceptedCategory('embeds')) {
    loadEmbeds();
    if (pendingYt) { const b = pendingYt; pendingYt = null; ytPlay(b); }
  } else if (root.classList.contains('embeds-on')) reload = true;
  if (CookieConsent.acceptedCategory('analytics')) loadAnalytics();
  else {
    try { sessionStorage.removeItem('ck-zrodlo'); } catch {}
    if (document.getElementById('gtm-js')) { clearGa(); reload = true; }
  }
  tallyLinks();
  // wycofana zgoda: strona ładuje się od nowa bez zewnętrznych elementów i bez statystyk
  if (reload) location.reload();
};

// Po wysłaniu formularza Tally pokaż drogę z powrotem na stronę (podstrona zgłoszenia)
addEventListener('message', (e) => {
  if (e.origin !== 'https://tally.so' || typeof e.data !== 'string' || !e.data.includes('Tally.FormSubmitted')) return;
  // zdarzenie kluczowe w Google Analytics (wysyła się tylko przy zgodzie na statystyki)
  (window as any).ckTrack?.('generate_lead', { form: 'trening' });
  const done = document.querySelector<HTMLElement>('[data-apply-done]');
  if (!done) return;
  done.hidden = false;
  document.querySelector('.apply')?.classList.add('is-done');
  dispatchEvent(new Event('ck-layout'));
});

CookieConsent.run({
  // revision 1: dodane statystyki (Google Analytics), więc wszyscy dostają baner jeszcze raz
  revision: 1,
  guiOptions: {
    consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false },
    preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
  },
  categories: {
    necessary: { enabled: true, readOnly: true },
    embeds: {},
    analytics: { autoClear: { cookies: [{ name: /^_ga/ }] } },
  },
  onConsent: sync,
  onChange: sync,
  language: {
    default: 'pl',
    translations: {
      pl: {
        consentModal: {
          title: cookies.title,
          description: bannerText,
          acceptAllBtn: cookies.accept,
          acceptNecessaryBtn: cookies.reject,
          showPreferencesBtn: cookies.settings,
        },
        preferencesModal: {
          title: cookies.prefs.title,
          acceptAllBtn: cookies.prefs.acceptAll,
          acceptNecessaryBtn: cookies.prefs.rejectAll,
          savePreferencesBtn: cookies.prefs.save,
          closeIconLabel: cookies.prefs.close,
          sections: [
            { title: cookies.prefs.necessary.t, description: cookies.prefs.necessary.d, linkedCategory: 'necessary' },
            { title: cookies.prefs.embeds.t, description: cookies.prefs.embeds.d, linkedCategory: 'embeds' },
            { title: cookies.prefs.analytics.t, description: cookies.prefs.analytics.d, linkedCategory: 'analytics' },
          ],
        },
      },
    },
  },
});
