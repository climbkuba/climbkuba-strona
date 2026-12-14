# Druk rozpiski z HTML do PDF (Chromium przez Playwright). Użycie: python3 tools/plany/drukuj.py trening-sily-palcow-lift-off [katalog_wyjściowy]
# Domyślnie zapisuje do tools/plany/out/<nazwa>.pdf oraz podgląd stron jako PNG.
import sys, pathlib
from playwright.sync_api import sync_playwright

name = sys.argv[1]
here = pathlib.Path(__file__).resolve().parent
out = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else here / 'out'
out.mkdir(parents=True, exist_ok=True)
src = (here / f'{name}.html').as_uri()
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto(src, wait_until='networkidle')
    pg.evaluate('document.fonts.ready')
    pg.pdf(path=str(out / f'{name}.pdf'), format='A4', print_background=True, prefer_css_page_size=True)
    pg.emulate_media(media='print')
    pg.set_viewport_size({'width': 794, 'height': 1123})
    for i, el in enumerate(pg.query_selector_all('.page')):
        el.screenshot(path=str(out / f'{name}-{i + 1}.png'))
    b.close()
print(out / f'{name}.pdf')
