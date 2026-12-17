// Zdarzenia Google Analytics. Wysyłane tylko wtedy, gdy odwiedzający zgodził się na statystyki
// (funkcja gtag istnieje dopiero po zgodzie, patrz src/scripts/consent.ts). Bez zgody nic nie wychodzi.
// Google Analytics sam liczy: wejścia na strony, przewinięcie strony, linki wychodzące i pobrania PDF.
// Tu dochodzą zdarzenia, które mówią, czy strona zdobywa klientów (lista w PLAN-POPRAWEK-KUMPLA.md).
type Params = Record<string, string | number>;
const w = window as any;

export function track(name: string, params: Params = {}) {
  try {
    if (typeof w.gtag === 'function') w.gtag('event', name, { page_path: location.pathname, ...params });
  } catch {}
}
w.ckTrack = track;

// Rodzaj kontaktu po adresie linku (telefon, e-mail, WhatsApp, Instagram, Facebook)
const contactOf = (href: string) => {
  if (href.startsWith('tel:')) return 'telefon';
  if (href.startsWith('mailto:')) return 'email';
  if (/wa\.me|whatsapp/i.test(href)) return 'whatsapp';
  if (/instagram\.com/i.test(href)) return 'instagram';
  if (/facebook\.com|m\.me/i.test(href)) return 'facebook';
  return '';
};

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  // Elementy oznaczone w kodzie: data-track="nazwa" (+ data-track-label)
  const el = t.closest<HTMLElement>('[data-track]');
  if (el) {
    const label = el.dataset.trackLabel || el.getAttribute('href') || '';
    const name = el.dataset.track!;
    if (name === 'contact_click') track('contact_click', { method: label || contactOf(el.getAttribute('href') || '') });
    else track(name, { label });
    return;
  }
  const a = t.closest<HTMLAnchorElement>('a[href]');
  if (a) {
    const href = a.getAttribute('href') || '';
    const method = contactOf(href);
    if (method) { track('contact_click', { method }); return; }
    // główne przyciski prowadzące do rezerwacji / formularza / startu współpracy
    if (a.classList.contains('btn') && /#umow|\/kontakt\/|\/trening\/zgloszenie\/|#menu/.test(href)) track('cta_click', { label: (a.textContent || '').trim().slice(0, 60) });
    // film z YouTube odtwarzany na stronie
    if (a.matches('[data-yt]')) track('video_play', { title: a.dataset.ytTitle || '' });
  }
  // opinia wideo (film na stronie)
  const vop = t.closest('.vop__play');
  if (vop) track('video_play', { title: 'opinia: ' + (vop.closest('figure')?.querySelector('figcaption')?.textContent || '').trim() });
  // przełącznik Stacjonarnie / Online
  const mode = t.closest<HTMLElement>('[data-mode-btn]');
  if (mode) track('mode_switch', { mode: mode.dataset.modeBtn || '' });
});

// Kalendarz rezerwacji pokazał się na ekranie (samej rezerwacji nie da się policzyć: dzieje się w okienku Google)
const cal = document.querySelector('.embed--cal');
if (cal && 'IntersectionObserver' in window) {
  let sent = false;
  const io = new IntersectionObserver((es) => {
    if (sent || !es.some((x) => x.isIntersecting) || !cal.querySelector('iframe')) return;
    sent = true;
    io.disconnect();
    track('booking_view');
  }, { threshold: 0.4 });
  io.observe(cal);
}
