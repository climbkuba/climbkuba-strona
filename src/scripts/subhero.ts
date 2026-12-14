// Hero podstron (Fizjoterapia, Trening): wielkie słowo na całą szerokość i jedno wejście, linia po linii.
const hero = document.querySelector<HTMLElement>('[data-wh]');
if (hero) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = () => {
    const word = hero.querySelector<HTMLElement>('[data-fit]');
    const box = word?.parentElement;
    if (!word || !box) return;
    const cs = getComputedStyle(box);
    const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    word.style.fontSize = '100px';
    word.style.fontSize = (100 * w) / word.getBoundingClientRect().width + 'px';
  };
  if (!reduced) document.documentElement.classList.add('wh-js');
  const go = () => { fit(); requestAnimationFrame(() => hero.classList.add('wh-play')); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
  setTimeout(() => hero.classList.add('wh-play'), 1600);
  // Montserrat może dojść później niż fonts.ready: dopasuj ponownie, gdy się załaduje
  document.fonts?.load('900 100px "Montserrat Variable"').then(fit);
  document.fonts?.addEventListener('loadingdone', fit);
  addEventListener('load', fit);
  addEventListener('resize', fit);
}
