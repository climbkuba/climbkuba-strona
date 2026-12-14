# Przed publikacją climbkuba.pl

Lista rzeczy do zrobienia w dniu startu i tuż przed nim. Dopisujemy tu wszystko, co odkładamy na publikację.
Założona data: 25.11.2026. Ostatnia aktualizacja listy: 1.12.2026.

## 1. Zgody i dokumenty (bez tego nie publikujemy)

Decyzje z 1.12.2026:
- Zgody (w tym Bartka Piotrowskiego i pozostałych osób) zbieram później. Regulaminy i politykę prywatności zrobimy później. Punkty niżej zostają otwarte.
- Opinie z Facebooka zostają jako osadzenia na stronie (na obecnej stronie działały bez problemu; brak wyświetlania w podglądzie to prawdopodobnie skutek wielu powtórzonych zapytań). Do sprawdzenia raz na żywym adresie.

- [ ] **Pisemne zgody osób z opinii wideo** na stronie Trening (2 nagrania: `trening-1`, oryginał `Captions_5CAD92.MP4`; `trening-2`, oryginał `Captions_CFBE91.MP4`). Zgoda na publikację wizerunku i wypowiedzi na stronie.
- [ ] **Pisemna zgoda Janka** na wideo-opinię na stronie Fizjoterapia (oryginał `OPINIE FIZJO/Captions_D2DBD4.MP4`). Bez zgody nagranie nie trafia na stronę.
- [ ] **Zgoda czterech pacjentów na podpis imieniem i nazwiskiem** pod screenami wiadomości na stronie Fizjoterapia: Michał Paluchiewicz, Paweł Gromek, Mateusz Konopko (sprawdzić pisownię, w wiadomości było „Matuesz”), Kamil Konka.
- [ ] **Zgoda na podpis imieniem i nazwiskiem pod opiniami na stronie Trening:** Basia Matyja (wideo), Jan Szczypiński (wideo na Fizjoterapii i screen), Piotr Leszkowicz, Christian Sorczyński-Gajer (sprawdzić pisownię: wielkie G w „Gajer”), Kornel Światłowski, Bartłomiej Tarnowski, Artur Iwański.
- [ ] Pisemne zgody do pozostałych opinii i zrzutów wiadomości (jeśli którejś jeszcze brakuje).
- [ ] Zgoda osób widocznych na zdjęciach na /o-mnie (Jeremy Lewis, prof. Volker Schöffl, dr Tyler Nelson) albo decyzja, że zdjęcia zostają bez niej. Do Twojej oceny.
- [ ] Regulamin i polityka prywatności: gotowe pliki + podpięcie linku „Regulaminy i dokumenty” w stopce (dziś jest nieaktywny).
- [ ] Polityka prywatności opisuje: baner cookies, Facebook (opinie), formularz Tally, ewentualną analitykę.

## 2. Indeksowanie i daty

- [ ] **Zdjąć `noindex`**: jedna linia w `src/layouts/Base.astro` (`<meta name="robots" content="noindex, nofollow" />`).
- [ ] **Ustawić faktyczną datę publikacji** materiałów: `date` w `src/content/materialy.ts` (dziś `2026-11-14`).
- [ ] Sprawdzić `public/robots.txt` (dziś: wszystko dozwolone, wskazuje mapę strony).
- [ ] Nagłówek `noindex` dla plików PDF oraz nagłówki bezpieczeństwa: ustawione w `vercel.json` (Vercel). Po publikacji sprawdzić, że działają, i potwierdzić na żywym adresie.
- [ ] **Nagłówki bezpieczeństwa** (z przeglądu bezpieczeństwa 17.11.2026): po wyborze hostingu dopisać w tym samym pliku co wyżej: wymuszenie HTTPS (`Strict-Transport-Security`), zakaz osadzania strony w cudzych witrynach (`X-Frame-Options: SAMEORIGIN`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. Ewentualną politykę `Content-Security-Policy` dodawać ostrożnie i sprawdzić na żywym adresie, że działają formularz Tally, kalendarz Google, posty z Facebooka i filmy.

## 3. Finalne sprawdzenie linków i mapy strony

- [ ] `npm run build` kończy się bez błędów (walidacja materiałów przechodzi).
- [ ] Test nawigacji: `python3 -m http.server 4399 -d dist`, potem `python3 tools/test-nawigacji.py` (90 sprawdzeń, 0 błędów).
- [ ] Mapa strony `/sitemap-index.xml`: są wszystkie strony, nie ma `/trening/zgloszenie/` ani `/kontakt/`.
- [ ] Przekierowanie `/kontakt` → strona główna, sekcja kontaktu. Sprawdzić też na hostingu (statyczne przekierowanie warto zamienić na przekierowanie 301 w ustawieniach hostingu).
- [ ] Stare adresy ze strony na Lovable: lista adresów i przekierowania 301, żeby nic nie dawało błędu 404.
- [ ] Wszystkie linki zewnętrzne (YouTube, Instagram, Facebook, Tally, kalendarz rezerwacji) otwierają właściwe miejsca.
- [ ] Przejść stronę na prawdziwym telefonie (Safari na iPhonie i Chrome na Androidzie): wstecz w Materiałach, menu, kontakt, opinie wideo, formularz.

## 4. Treści i zdjęcia do uzupełnienia

- [ ] Strona Fizjoterapia: 4 zdjęcia z dopiskiem „zdjęcie do wymiany”.
- [ ] Skany dwóch nowych certyfikatów (Athletic Shoulder; Sports Medical Course), jeśli chcesz, żeby miały ikonkę oka.
- [ ] Tytuł w Google dla /o-mnie: potwierdzić („O mnie | Jakub Urbańczyk, fizjoterapeuta i trener | ClimbKuba”).
- [ ] Opinie wideo dla strony Fizjoterapia (komponent jest gotowy, lista `fizjo` w `src/content/opinie-wideo.ts` jest pusta).

## 5. Po publikacji (ten sam dzień)

- [ ] Google Search Console i Bing Webmaster Tools: dodać stronę, zgłosić mapę strony.
- [ ] Test danych strukturalnych na żywym adresie (Rich Results Test, validator.schema.org).
- [ ] Lighthouse na żywym adresie (po zdjęciu `noindex` wynik SEO powinien wzrosnąć z 69).
- [ ] Analityka (Plausible albo GA4): decyzja i podpięcie. Zdarzenia są już oznaczone w kodzie, nic się nie wysyła, dopóki analityki nie ma.
- [ ] Sprawdzić baner cookies na żywym adresie: Facebook, Google i Tally nie ładują się przed zgodą.

## 6. Czego NIE ma na produkcji

- Pływający pasek na dole ekranu w podglądzie to narzędzie deweloperskie Astro. Pojawia się tylko przy podglądzie roboczym (`npm run dev`), w zbudowanej stronie go nie ma.
- Foldery z oryginałami („O MNIE MATERIAŁY”, „OPINIE VIDEO”, „Materiały edukacyjne”, „Certyfikaty”) nie trafiają na serwer. Publikowany jest tylko folder `dist`.
