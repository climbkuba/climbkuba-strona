# Render okładek 16:9 z miniatury-barku.html do miniatury/<slug>.png (1920×1080). Potem: npm run materialy
import pathlib
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).parent.resolve()
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 960, 'height': 1080}, device_scale_factor=2)
    pg.goto((here / 'miniatury-barku.html').as_uri())
    pg.evaluate('document.fonts.ready')
    for el in pg.query_selector_all('.m'):
        el.screenshot(path=str(here / 'miniatury' / f"{el.get_attribute('id')}.png"))
    b.close()
