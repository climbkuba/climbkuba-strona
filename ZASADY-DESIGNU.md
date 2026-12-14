# Zasady designu ClimbKuba

Zebrane z postów i rolek, które Kuba wrzucał w rozmowie (30.11.2026), oraz z decyzji podjętych przy budowie strony. Przy każdej zasadzie jest zaznaczone, czy jakiś zainstalowany skill już ją zawiera.

**Źródła:**
- **P1:** lubosvolkov, „7 Typography Mistakes”.
- **P2:** luma.design, „Rules of typography”.
- **P3:** GG Design Hub, „Good design is about making the right decisions” (01–06).
- **P4:** GG Design Hub, „Fix 01–05” (przed i po).
- **R:** 4 rolki z folderu `UNSLOPE!`.
- **Kuba:** Twoje decyzje z tej rozmowy.

**Skróty skilli:**
- **WT:** web-typography.
- **TD:** top-design.
- **AD:** apple-design.
- **TS:** design-taste-frontend.
- **IM:** impeccable.
- **CB:** climbkuba-brand.
- **US:** unslop.

---

## 1. Typografia

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Maksymalnie 2–3 kroje, a najlepiej jedna rodzina z różnymi grubościami. U nas: Montserrat. | P1, P2 | Tak: WT, CB |
| Para krojów musi się wyraźnie różnić (na przykład szeryf z bezszeryfowym albo cienki z grubym). Dwa podobne kroje wyglądają na pomyłkę. | P1, P2 | Tak: WT |
| Nie zmieniaj fontu, popraw to, jak go używasz. Dobry font źle użyty dalej wygląda źle. | P4 | Częściowo: WT („Fix how you use it” wynika z części o pomiarach) |
| Długość linii tekstu: 45–75 znaków. | P1, P4 | Tak: WT, TS, CB (do 62 znaków) |
| Interlinia: tekst ciągły około 1.4–1.6, nagłówki ciasno (około 1.0–1.2). | P1 (120–150%), P4 | Tak: WT, AD, CB. **Uwaga:** P1 podaje 120–150%, a WT i CB mówią 1.5–1.6 dla tekstu. Trzymamy się 1.5–1.6. |
| Odstępy między literami zależą od wielkości: duże napisy ciaśniej (ujemnie), mały tekst normalnie albo minimalnie szerzej. | P2 | Tak: AD, WT, CB |
| Nie pogrubiaj wszystkiego. Gruby tekst działa tylko wtedy, gdy obok jest zwykły. | P1 | Częściowo: WT (zasada „nie ruszaj wszystkich trzech dźwigni naraz”) |
| Sprawdzaj tekst w prawdziwej wielkości, na prawdziwym ekranie (telefon i komputer), a nie na podglądzie. | P1, P4 | Tak: WT, TS (inspektor na 3 szerokościach) |

## 2. Hierarchia

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Daj ludziom jedną rzecz, na którą patrzą najpierw. Potem drugą, potem trzecią. | P3, P4 | Tak: WT, TD, IM |
| Hierarchię robi się wielkością, grubością, kolorem (kontrastem) i odstępem. Między sąsiednimi poziomami zmieniaj jedną lub dwie z tych rzeczy, nie wszystkie. | P1, P2, P3 | Tak: WT |
| Ważne większe, a tekst pomocniczy ciszej (mniejszy albo jaśniejszy). | P4 | Tak: WT, TD |
| Grupowanie przez bliskość: rzeczy, które należą do siebie, stoją bliżej, a większy odstęp oddziela grupy. Równe odstępy wszędzie sprawiają, że tekst rozpada się na kawałki. | Kuba (hero na telefonie) | Tak: WT („Headings look disconnected”), IM layout |

## 3. Układ i odstępy

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Jedna skala odstępów (u nas siatka co 4 px), a nie przypadkowe wartości. | P1 | Tak: CB |
| Wszystko wyrównane do jednej siatki. | P4 | Tak: TD, IM |
| Daj produktowi i najważniejszej rzeczy miejsce. Mniej rzeczy naraz to mocniejszy przekaz. | P4 | Tak: TD, TS |
| Mniej nie zawsze znaczy lepiej. Usuwanie bez powodu też psuje stronę: zostaw to, co daje wartość, a usuń to, co robi szum. | P3 | Tak: TS (pusta strona przegrywa z pełną) |

## 4. Każdy element musi mieć powód

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Nie dodawaj czegoś tylko dlatego, że jest puste miejsce. Jeśli coś nie poprawia strony, zapytaj, czy ma tam być. | P3 | Tak: TD, TS, IM |
| Najpierw jasność, potem kreatywność. Jeśli ktoś musi się domyślać, uprość. | P3 | Tak: TS, IM |
| Projektuj dla swoich klientów (wspinaczy i osób z barkiem), a nie dla innych projektantów. | P3 | Tak: IM (tryby), TS (pomysł z tematu) |
| Usuń ozdobniki, które nic nie dodają, i informacje powtórzone dwa razy. | P4, R | Tak: US, TS |

## 5. Spójność marki

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Wszędzie to samo logo, kolory i typografia. Zmienianie stylu bez powodu osłabia rozpoznawalność. | P3, P4 | Tak: CB |
| Te same rzeczy nazywane tak samo na całej stronie (na przykład przycisk „Zarezerwuj termin” w menu, w hero i na stronie głównej). | Kuba | Częściowo: AD (zasada spójności) |
| Kontrast tekstu musi być wystarczający, żeby dało się go czytać. | P4 | Tak: CB, TS |

## 6. Czego unikamy (znaki strony robionej przez AI)

Decyzje z rolek UNSLOPE! i Twoich uwag. Pełna lista jest w `podglad-unslop/LISTA-ZADAN.md`.

| Zasada | Źródło | Już w skillu? |
|---|---|---|
| Bez kursywy-akcentu (jedno pochyłe słowo w nagłówku). | R, US, Kuba | Tak: US |
| Bez małych etykiet nad każdym nagłówkiem i bez kolorowych podkreśleń pod nagłówkami. | R, US, Kuba | Tak: US, TS |
| Bez kropek między słowami jako ozdoby. | R, Kuba | Tak: US |
| Bez strzałki na każdym przycisku. | R, Kuba | Tak: US |
| Mniej animacji: sekcje nie wjeżdżają przy przewijaniu. Zostają tylko animacje, które coś pokazują (karty „Jak wygląda wizyta”, 12 tygodni). | R, Kuba | Częściowo: TS (wymaga ruchu, tu świadomie go ograniczamy) |
| Bez zdjęć stockowych i bez postaci robionych przez AI. Tylko Twoje zdjęcia i wycięcia. | Kuba | Tak: CB |
| Tło zostaje Night Studio. Postać ma światło z góry, a nie ostrą poświatę z widocznymi krawędziami. | Kuba | Tak: CB |

---

## Czy zasady się powielają?

Tak, prawie wszystkie zasady z postów są już w zainstalowanych skillach. Najwięcej w web-typography (typografia i hierarchia), climbkuba-brand (spójność, siatka 4 px, kolory) i unslop (czego unikać). Posty nie wnoszą sprzecznych reguł, z jednym wyjątkiem: interlinia tekstu. P1 podaje 120–150%, a skille 150–160%. Na stronie zostaje 1.5–1.6.

Trzy rzeczy z postów nie są w skillach powiedziane wprost. Warto je pamiętać przy każdej poprawce:
1. **Nie zmieniaj fontu, popraw sposób użycia.**
2. **Za dużo grubego tekstu niszczy hierarchię.**
3. **Mniej nie zawsze znaczy lepiej:** usuwa się szum, a nie wartość.

Nie trzeba więc instalować nowego skilla. Ten plik wystarczy jako ściągawka dla tej strony.
