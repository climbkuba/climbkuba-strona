// Baner cookies (biblioteka vanilla-cookieconsent, MIT). Wybór zapisuje się tylko w przeglądarce odwiedzającego.
// Kalendarz Google ładuje się dopiero po kliknięciu "Akceptuję". Posty z Facebooka i formularz Tally ładują się od razu
// (decyzje właściciela 30.11.2026 i 14.12.2026).
// Link "Ustawienia cookies" w stopce (data-cc="show-consentModal") otwiera baner ponownie.
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import * as CookieConsent from 'vanilla-cookieconsent';
import { cookies } from '../content/site';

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

function loadEmbeds() {
  if (root.classList.contains('embeds-on')) return;
  root.classList.add('embeds-on');
  // Ramki (np. kalendarz Google): adres trafia do strony dopiero teraz
  document.querySelectorAll<HTMLElement>('[data-embed]').forEach((box) => {
    if (box.dataset.embed === 'tally' || box.querySelector('iframe')) return; // Tally: bez zgody, patrz loadTally()
    const f = document.createElement('iframe');
    f.title = box.dataset.title || '';
    f.loading = 'lazy';
    f.src = box.dataset.src!;
    box.append(f);
  });
  dispatchEvent(new Event('ck-layout'));
}

// Formularz Tally: ładuje się od razu, bez zgody w banerze (decyzja właściciela 14.12.2026)
function loadTally() {
  document.querySelectorAll<HTMLElement>('[data-embed="tally"]').forEach((box) => {
    if (box.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.title = box.dataset.title || '';
    // Formularz Tally: do adresu dopisujemy źródło wejścia; skrypt Tally dopasowuje wysokość ramki do treści
    const u = new URL(box.dataset.src!);
    u.searchParams.set('zrodlo', (window as any).__zrodlo ? (window as any).__zrodlo() : 'strona');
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
  });
}
loadTally();

// Posty z Facebooka (decyzja właściciela 30.11.2026): ładują się bez zgody na cookies,
// skrypt FB dopiero wtedy, gdy karuzela opinii zbliża się do ekranu.
function initFbWalls() {
  if (!document.querySelector('.fb-post') || document.getElementById('fb-sdk')) return;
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
initFbWalls();

const sync = () => {
  if (CookieConsent.acceptedCategory('embeds')) loadEmbeds();
  else if (root.classList.contains('embeds-on')) location.reload();
};

// Po wysłaniu formularza Tally pokaż drogę z powrotem na stronę (podstrona zgłoszenia)
addEventListener('message', (e) => {
  if (e.origin !== 'https://tally.so' || typeof e.data !== 'string' || !e.data.includes('Tally.FormSubmitted')) return;
  const done = document.querySelector<HTMLElement>('[data-apply-done]');
  if (!done) return;
  done.hidden = false;
  document.querySelector('.apply')?.classList.add('is-done');
  dispatchEvent(new Event('ck-layout'));
});

CookieConsent.run({
  guiOptions: { consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false } },
  categories: { necessary: { enabled: true, readOnly: true }, embeds: {} },
  onConsent: sync,
  onChange: sync,
  language: {
    default: 'pl',
    translations: {
      pl: {
        consentModal: {
          title: cookies.title,
          description: cookies.text,
          acceptAllBtn: cookies.accept,
          acceptNecessaryBtn: cookies.reject,
        },
        preferencesModal: { sections: [] },
      },
    },
  },
});
