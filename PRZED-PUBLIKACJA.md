# Przed publikacją climbkuba.pl

Aktualizacja: 14.12.2026. Strona jest gotowa do publikacji:
- `noindex` jest zdjęty, więc Google może pokazywać stronę;
- data publikacji materiałów to 14.12.2026;
- kod jest w prywatnym repozytorium GitHub: `climbkuba/climbkuba-strona`, gałąź `main`.

## Decyzje właściciela (14.12.2026)

- Zgody osób z opinii, zrzutów wiadomości i zdjęć: pytam ludzi po publikacji, gdy pokażę im stronę. Jeśli ktoś się nie zgodzi, wycofuję jego opinię.
- Zdjęcia z Jeremym Lewisem, prof. Volkerem Schöfflem i dr. Tylerem Nelsonem na /o-mnie zostają.
- Baner cookies zgodnie z RODO: posty z Facebooka, formularz Tally i kalendarz Google ładują się dopiero po kliknięciu „Akceptuję”. Do tego czasu w ich miejscu jest kafelek z przyciskiem zgody i linkiem do otwarcia w nowej karcie.
- Polityka prywatności: dorabiam ją. Do tego czasu jest wyłączona (przełącznik `SHOW_PRIVACY_POLICY` w `src/content/dokumenty-flagi.mjs`).

## 1. Publikacja na Vercelu

- [ ] vercel.com: zaloguj się przez GitHub, kliknij Add New, potem Project, wybierz `climbkuba-strona` i kliknij Deploy. Vercel sam rozpozna Astro, ustawień nie trzeba zmieniać.
- [ ] Domena: w projekcie na Vercelu otwórz Settings, potem Domains, i dodaj `climbkuba.pl` oraz `www.climbkuba.pl`. U rejestratora domeny ustaw rekordy DNS, które pokaże Vercel.
- [ ] Stare adresy ze strony na Lovable: spisać je i dopisać przekierowania 301 w `vercel.json` (sekcja `redirects`), żeby żaden stary link nie dawał błędu 404.

## 2. Sprawdzenie na żywym adresie (zaraz po starcie)

- [ ] Strona otwiera się pod `https://climbkuba.pl`, a `www` przekierowuje na adres główny (albo odwrotnie).
- [ ] Na telefonie (iPhone i Android) działają: menu, przełącznik stacjonarnie/online, materiały, opinie wideo, posty z Facebooka, formularz zgłoszenia, kontakt.
- [ ] Baner cookies: przed kliknięciem „Akceptuję” nie ładują się Facebook, Tally ani kalendarz Google. Po kliknięciu pokazują się opinie z Facebooka, formularz zgłoszenia i kalendarz.
- [ ] Linki zewnętrzne (YouTube, Instagram, Facebook, Tally, kalendarz) otwierają właściwe miejsca.
- [ ] Strona „Regulaminy i dokumenty”: każdy z 9 PDF-ów się otwiera.
- [ ] `/kontakt/` to osobna podstrona: dane kontaktowe, kalendarz rezerwacji i formularz zgłoszeniowy (oba po zgodzie na cookies).
- [ ] Mapa strony `https://climbkuba.pl/sitemap-index.xml` zawiera wszystkie strony.

## 3. Po publikacji (ten sam dzień albo następny)

- [ ] Google Search Console i Bing Webmaster Tools: dodać stronę i zgłosić mapę strony.
- [ ] Test danych strukturalnych: Rich Results Test i validator.schema.org.
- [ ] Lighthouse na żywym adresie.
- [ ] Analityka (Plausible albo GA4): decyzja i podpięcie. Zdarzenia są już oznaczone w kodzie. Nic się nie wysyła, dopóki analityka nie zostanie podpięta.

## 4. Później

- [ ] Polityka prywatności: podmienić plik `dokumenty-ukryte/Polityka_prywatnosci_climbkuba.pdf` na gotowy, ustawić `SHOW_PRIVACY_POLICY = true` i podlinkować zdanie o Polityce prywatności w banerze cookies.
- [ ] Opcjonalnie: skany certyfikatów Athletic Shoulder i Sports Medical Course (żeby miały ikonkę oka).
- [ ] Aktualizacja silnika strony (Astro 5 → nowsza wersja). Audyt z 14.12.2026 wykazał w nim luki, ale dotyczą one stron z serwerem. Ta strona jest statyczna, więc realne ryzyko jest niskie.

## Jak to działa

- Na serwer trafia tylko zbudowana strona. Vercel buduje ją sam z repozytorium (`npm run build`).
- Oryginały zdjęć, filmów i opinii oraz stare podglądy są w folderze `Strona CLAUDE - archiwum` obok projektu. Nie ma ich w repozytorium.
- Nagłówki bezpieczeństwa i `noindex` dla PDF-ów z materiałami są w `vercel.json`. HTTPS Vercel włącza sam.
- Każda zmiana wysłana na GitHub (`git push`) automatycznie aktualizuje stronę na Vercelu.
