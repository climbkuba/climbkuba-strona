// „Jak wygląda wizyta” (Fizjoterapia): lista etapów po lewej podświetla etap, którego karta jest właśnie na ekranie.
const nav = document.querySelector<HTMLElement>('[data-steps-nav]');
const items = [...document.querySelectorAll<HTMLElement>('.stack__item')];
if (nav && items.length) {
  const lis = [...nav.querySelectorAll('li')];
  let cur = -1;
  const paint = () => {
    const line = innerHeight * 0.5;
    let idx = 0;
    items.forEach((it, i) => { if (it.getBoundingClientRect().top <= line) idx = i; });
    if (idx === cur) return;
    cur = idx;
    lis.forEach((li, i) => li.classList.toggle('is-on', i === idx));
  };
  let raf = 0;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); }, { passive: true });
  addEventListener('resize', paint);
  paint();
}
