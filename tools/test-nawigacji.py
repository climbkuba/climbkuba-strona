# Test nawigacji w zbudowanej stronie (folder dist) w prawdziwej przeglądarce Chromium: telefon i komputer.
# Uruchomienie:  npm run build  →  python3 -m http.server 4399 -d dist  →  python3 tools/test-nawigacji.py
# Sprawdza realne ścieżki: wstecz z zachowaniem miejsca i filtrów, link „Wróć”, pasek ścieżki, menu, kontakt.
import sys, json
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4399'
results = []

def check(dev, name, ok, info=''):
    results.append((dev, name, bool(ok), info))
    print(('OK  ' if ok else 'BŁĄD'), f'[{dev}]', name, ('· ' + str(info)) if info and not ok else '')

def settle(page, ms=700):
    page.wait_for_load_state('load')
    page.wait_for_timeout(ms)

def y(page):
    return page.evaluate('Math.round(scrollY)')

def scroll_to(page, sel, off=-200):
    page.evaluate("""([sel, off]) => { const el = document.querySelector(sel); const y = el.getBoundingClientRect().top + scrollY + off;
        if (window.__lenis) window.__lenis.scrollTo(y, {immediate: true, force: true}); else scrollTo(0, y); }""", [sel, off])
    page.wait_for_timeout(350)

def consent(page):
    # baner cookies zasłania dół ekranu: wybieramy „tylko niezbędne”, jeśli jest
    page.evaluate("""() => { const b = document.querySelector('#cc-main [data-role="necessary"]'); if (b) b.click(); }""")
    page.wait_for_timeout(300)

def run(dev, ctx, mobile):
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(f'{page.url}: {e}'))

    # --- 1. katalog: wyszukiwarka + filtr + przewinięcie → materiał → WSTECZ ---
    page.goto(BASE + '/materialy/'); settle(page); consent(page)
    page.fill('[data-cat-q]', 'bark'); page.wait_for_timeout(400)
    page.click('[data-f="kind"][data-v="film"]'); page.wait_for_timeout(500)
    url_state = page.url
    check(dev, 'filtry i wyszukiwarka zapisane w adresie', 'q=bark' in url_state and 'typ=film' in url_state, url_state)
    scroll_to(page, '[data-cat-grid] [data-card]:not([hidden])', -120)
    y0 = y(page)
    first = page.locator('[data-cat-grid] [data-card]:not([hidden])').first
    slug = first.get_attribute('data-slug')
    first.click(); page.wait_for_url(f'**/materialy/{slug}/**'); settle(page)
    check(dev, 'wejście w materiał z katalogu', f'/materialy/{slug}/' in page.url, page.url)
    check(dev, 'podstrona materiału otwiera się od góry', y(page) < 40, y(page))
    page.go_back(); settle(page, 1300)
    check(dev, 'WSTECZ: ten sam adres z filtrami', page.url == url_state, page.url)
    check(dev, 'WSTECZ: wyszukiwarka nadal ma wpisany tekst', page.input_value('[data-cat-q]') == 'bark', page.input_value('[data-cat-q]'))
    check(dev, 'WSTECZ: filtr „Film” nadal zaznaczony', page.get_attribute('[data-f="kind"][data-v="film"]', 'aria-pressed') == 'true')
    check(dev, 'WSTECZ: to samo miejsce strony', abs(y(page) - y0) <= 40, f'było {y0}, jest {y(page)}')
    # wyszukiwarka działa po powrocie (bez odświeżania)
    page.fill('[data-cat-q]', 'troczki'); page.wait_for_timeout(500)
    n = page.locator('[data-cat-grid] [data-card]:not([hidden])').count()
    check(dev, 'po powrocie wyszukiwarka nadal filtruje', 0 < n < 26 and 'q=troczki' in page.url, f'{n} kart, {page.url}')
    page.click('[data-cat-clear]:not([hidden])'); page.wait_for_timeout(400)
    check(dev, '„Wyczyść filtry” czyści adres', 'q=' not in page.url and 'typ=' not in page.url, page.url)

    # --- 2. link „Wróć” na podstronie: wraca do katalogu w to samo miejsce ---
    page.goto(BASE + '/materialy/?temat=palce'); settle(page);
    scroll_to(page, '[data-cat-grid] [data-card]:not([hidden])', -150)
    card = page.locator('[data-cat-grid] [data-card]:not([hidden])').nth(1)
    card.scroll_into_view_if_needed(); page.wait_for_timeout(300)
    y0 = y(page); url0 = page.url
    card.click(); settle(page)
    check(dev, 'link „Wróć” widoczny na podstronie', page.locator('[data-back]').first.is_visible())
    page.locator('[data-back]').first.click(); page.wait_for_url('**/materialy/?temat=palce**'); settle(page, 1300)
    check(dev, '„Wróć”: katalog z tym samym filtrem i miejscem', page.url == url0 and abs(y(page) - y0) <= 40, f'{page.url} · było {y0}, jest {y(page)}')

    # --- 3. hub → materiał → „Wróć” → hub w tym samym miejscu ---
    page.goto(BASE + '/materialy/bark/'); settle(page)
    check(dev, 'hub: link „Wróć” widoczny', page.locator('[data-back]').first.is_visible())
    scroll_to(page, '.cat__grid [data-card]:nth-child(3)', -200)
    card = page.locator('.cat__grid [data-card]').nth(2)
    card.scroll_into_view_if_needed(); page.wait_for_timeout(300); y0 = y(page)
    card.click(); settle(page)
    page.locator('[data-back]').first.click(); page.wait_for_url('**/materialy/bark/'); settle(page, 1300)
    check(dev, '„Wróć” z materiału do huba: to samo miejsce', abs(y(page) - y0) <= 40, f'było {y0}, jest {y(page)}')
    # wejście bezpośrednie (bez historii): „Wróć” prowadzi do huba materiału
    p2 = ctx.new_page(); p2.goto(BASE + '/materialy/urazy-troczkow-wspinaczka/'); settle(p2)
    p2.locator('[data-back]').first.click(); p2.wait_for_load_state('load'); p2.wait_for_timeout(500)
    check(dev, 'wejście z zewnątrz: „Wróć” prowadzi do huba', p2.url.endswith('/materialy/palce/'), p2.url)
    p2.locator('[data-back]').first.click(); p2.wait_for_timeout(1500)
    check(dev, 'hub po wejściu z materiału: „Wróć” wraca do materiału', '/materialy/urazy-troczkow-wspinaczka/' in p2.url, p2.url)
    p2.close()

    # --- 4. ścieżka: zakładka → krok 1 → następny → poprzedni → wróć do ścieżki ---
    page.goto(BASE + '/materialy/#sciezki'); settle(page, 1500)
    page.click('[data-path-tab="palec"]'); page.wait_for_timeout(500)
    page.locator('#path-palec .pitem__link').first.click(); settle(page)
    bar = page.locator('.pbar:not([hidden])')
    check(dev, 'pasek ścieżki na kroku 1', bar.count() == 1 and 'Dolegliwości bólowe palca' in bar.inner_text() and 'krok 1 z 6' in bar.inner_text(), bar.inner_text() if bar.count() else 'brak')
    check(dev, 'krok 1: brak „Poprzedni krok”, jest „Następny krok”', bar.locator('text=Poprzedni krok').count() == 0 and bar.locator('text=Następny krok').count() == 1)
    bar.locator('text=Następny krok').click(); settle(page)
    bar = page.locator('.pbar:not([hidden])')
    check(dev, '„Następny krok” → krok 2 z 6', 'krok 2 z 6' in bar.inner_text(), bar.inner_text())
    bar.locator('text=Poprzedni krok').click(); settle(page)
    bar = page.locator('.pbar:not([hidden])')
    check(dev, '„Poprzedni krok” → krok 1 z 6', 'krok 1 z 6' in bar.inner_text(), bar.inner_text())
    bar.locator('text=Wróć do ścieżki').click(); page.wait_for_url('**/materialy/?sciezka=palec#sciezki'); settle(page, 2200)
    sel = page.get_attribute('[data-path-tab="palec"]', 'aria-selected')
    top = page.evaluate("document.querySelector('#sciezki').getBoundingClientRect().top")
    vis = page.evaluate("!document.querySelector('#path-palec').hidden")
    check(dev, '„Wróć do ścieżki”: katalog w sekcji ścieżek, ta ścieżka rozwinięta', sel == 'true' and vis and -400 < top < 300, f'selected={sel} widoczna={vis} top={round(top)}')
    # materiał w dwóch ścieżkach: pasek pokazuje tę, z której przyszedł odwiedzający
    page.goto(BASE + '/materialy/rozgrzewka-palcow-dla-wspinaczy/?sciezka=start'); settle(page)
    t = page.locator('.pbar:not([hidden])').inner_text()
    check(dev, 'materiał w dwóch ścieżkach: pokazana właściwa', 'Zaczynam wspinanie' in t and 'krok 2 z 4' in t, t)
    # ostatni krok ścieżki siłowej: baza ćwiczeń
    page.goto(BASE + '/materialy/baza-cwiczen/'); settle(page)
    check(dev, 'baza ćwiczeń: link „Wróć” widoczny', page.locator('[data-back]').first.is_visible())
    t = page.locator('.pbar:not([hidden])').inner_text()
    check(dev, 'baza ćwiczeń: pasek ścieżki (krok 4 z 4)', 'krok 4 z 4' in t and 'Poprzedni krok' in t, t)

    # --- 5. „obejrzane / przeczytane” przenosi się między stronami bez odświeżania ---
    page.goto(BASE + '/materialy/?sciezka=bark#sciezki'); settle(page, 1500)
    btn = page.locator('#path-bark [data-seen-toggle]').first
    before = btn.get_attribute('aria-pressed')
    btn.click(); page.wait_for_timeout(300)
    check(dev, 'oznaczanie kroku działa', btn.get_attribute('aria-pressed') != before)
    done = page.locator('#path-bark [data-path-done]').inner_text()
    page.locator('#path-bark .pitem__link').nth(1).click(); settle(page)
    page.go_back(); settle(page, 1300)
    check(dev, 'po powrocie postęp ścieżki zachowany', page.locator('#path-bark [data-path-done]').inner_text() == done and page.get_attribute('[data-path-tab="bark"]', 'aria-selected') == 'true')
    page.locator('#path-bark [data-seen-toggle]').first.click()

    # --- 6. spis treści i menu po przejściu między stronami ---
    page.goto(BASE + '/materialy/trening/'); settle(page)
    page.locator('.cat__grid [data-card]').first.click(); settle(page)
    toc = page.locator('[data-toc]')
    if mobile:
        was = toc.evaluate('e => e.open')
        toc.locator('summary').click(); page.wait_for_timeout(300)
        check(dev, 'spis treści rozwija się po przejściu z huba', toc.evaluate('e => e.open') != was)
        if toc.evaluate('e => e.open'):
            toc.locator('a').nth(1).click(); page.wait_for_timeout(1800)
            check(dev, 'klik w spis treści przewija do sekcji', y(page) > 200, y(page))
        page.click('#burger'); page.wait_for_timeout(500)
        check(dev, 'menu mobilne otwiera się po przejściu', page.evaluate("document.documentElement.classList.contains('menu-open')"))
        page.locator('#sheet a', has_text='Materiały').click(); page.wait_for_url('**/materialy/'); settle(page)
        check(dev, 'menu mobilne: przejście do Materiałów i menu zamknięte', not page.evaluate("document.documentElement.classList.contains('menu-open')"))
        page.go_back(); settle(page, 1200)
        check(dev, 'WSTECZ po użyciu menu: menu zamknięte, strona działa', not page.evaluate("document.documentElement.classList.contains('menu-open')"))
        page.click('#burger'); page.wait_for_timeout(400)
        check(dev, 'menu mobilne działa po WSTECZ', page.evaluate("document.documentElement.classList.contains('menu-open')"))
        page.click('#burger'); page.wait_for_timeout(300)
    else:
        check(dev, 'spis treści widoczny (komputer)', toc.evaluate('e => e.open'))
        toc.locator('a').nth(1).click(); page.wait_for_timeout(1800)
        check(dev, 'klik w spis treści przewija do sekcji', y(page) > 200, y(page))

    # --- 7. tag z podstrony → katalog z filtrem → karta → WSTECZ ---
    page.goto(BASE + '/materialy/red-s-wspinaczka/'); settle(page)
    page.locator('.mtags .tag-link').first.click(); settle(page, 1800)
    check(dev, 'tag otwiera katalog z filtrem', 'tag=' in page.url and page.locator('[data-cat-grid] [data-card]:not([hidden])').count() < 26, page.url)
    card = page.locator('[data-cat-grid] [data-card]:not([hidden])').first
    card.scroll_into_view_if_needed(); page.wait_for_timeout(300)
    url0 = page.url; y0 = y(page)
    card.click(); settle(page)
    page.go_back(); settle(page, 1300)
    check(dev, 'WSTECZ do katalogu z tagiem: to samo miejsce', page.url == url0 and abs(y(page) - y0) <= 60, f'było {y0}, jest {y(page)}')
    page.go_forward(); settle(page)
    check(dev, 'DALEJ po WSTECZ: podstrona materiału', '/materialy/' in page.url and page.locator('[data-mat]').count() == 1, page.url)

    # --- 8. „Kontakt” w menu z każdej strony ---
    for path in ['/', '/fizjoterapia/', '/trening/', '/o-mnie/', '/materialy/', '/materialy/bark/', '/materialy/urazy-troczkow-wspinaczka/', '/materialy/baza-cwiczen/', '/trening/zgloszenie/']:
        page.goto(BASE + path); settle(page, 900); consent(page)
        if mobile:
            page.click('#burger'); page.wait_for_timeout(450)
            page.locator('#sheet a', has_text='Kontakt').click()
        else:
            page.locator('.nav__links a', has_text='Kontakt').click()
        page.wait_for_timeout(2600)
        top = page.evaluate("document.querySelector('#kontakt .kontakt__box').getBoundingClientRect().top")
        check(dev, f'„Kontakt” z {path}', page.url.endswith('#kontakt') and 40 < top < page.viewport_size['height'] * 0.75, f'top={round(top)} url={page.url}')
    page.goto(BASE + '/kontakt/'); page.wait_for_timeout(2500)
    check(dev, 'stary adres /kontakt przekierowuje do kontaktu na stronie głównej', page.url.rstrip('/').endswith('#kontakt') and '/kontakt/' not in page.url, page.url)

    # --- 9. /o-mnie i linki do niego ---
    page.goto(BASE + '/materialy/bol-barku-usg-czy-rezonans/'); settle(page)
    page.locator('.author a').click(); settle(page)
    check(dev, 'ramka autora prowadzi do /o-mnie', page.url.endswith('/o-mnie/'), page.url)
    check(dev, '/o-mnie: 6 etapów na osi', page.locator('[data-stage]').count() == 6)
    check(dev, 'brak błędów JavaScript w trakcie testów', not errors, errors[:3])
    page.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    run('komputer', b.new_context(viewport={'width': 1280, 'height': 800}), False)
    run('telefon', b.new_context(**p.devices['iPhone 13']), True)
    b.close()

bad = [r for r in results if not r[2]]
print(f'\nRazem: {len(results)} sprawdzeń, błędów: {len(bad)}')
json.dump(results, open('.lh/test-nawigacji.json', 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
