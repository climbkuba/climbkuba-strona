# Jak dodać nowy materiał do zakładki Materiały

Jeden materiał to **jeden plik** w folderze `materialy/`. Katalog, filtry, huby, liczniki, wyszukiwarka i mapa strony aktualizują się same.

## Krok po kroku

1. Skopiuj podobny plik z folderu `materialy/` (film, plan albo materiał dla pacjentów) i zmień mu nazwę.
   Nazwa pliku to adres strony, pod tematem z pola `temat`: `rozgrzewka-barkow.md` z `temat: bark` da adres `/materialy/bark/rozgrzewka-barkow/`.
   Tylko małe litery bez polskich znaków, cyfry i myślniki.
2. Uzupełnij pola na górze pliku (między liniami `---`) i treść pod spodem.
3. Jeśli materiał ma PDF: wrzuć oryginał do folderu `Materiały edukacyjne`.
4. W terminalu, w folderze projektu, uruchom:

```bash
npm run materialy
```

   To polecenie pobiera miniaturę filmu z YouTube i przygotowuje PDF (kopia z metadanymi + okładka). Oryginałów nie zmienia.
5. Sprawdź stronę (ikona „Otwórz stronę”) albo zbuduj ją poleceniem `npm run build`.

Jeśli czegoś brakuje, budowa strony zatrzyma się i wypisze po polsku, w którym pliku i jakiego pola brakuje.

## Pola na górze pliku

| Pole | Wymagane | Co wpisać |
|---|---|---|
| `tytul_google` | tak | Tytuł w wynikach Google, do ok. 60 znaków, na końcu ` \| ClimbKuba` |
| `opis_google` | tak | Opis w wynikach Google, do ok. 155 znaków. Jest też opisem na karcie w katalogu |
| `typ` | tak | `film`, `plan` albo `pacjent` |
| `temat` | tak | `bark`, `palce`, `trening` albo `wspinanie-i-zdrowie` |
| `kolejnosc` | nie | Liczba. Im mniejsza, tym wyżej w hubie i katalogu |
| `dla` | tak | Jedna lub kilka: `[bol, start, trening]` |
| `tagi` | tak | Lista w nawiasach kwadratowych, np. `[bark, rozgrzewka]`. Nowy tag powstaje sam |
| `powiazane` | tak | Co najmniej 2 nazwy plików (bez `.md`) do sekcji „Powiązane materiały” |
| `wspolpraca` | tak | Zdanie na końcu strony: `bark`, `uraz` albo `trening` |
| `schema` | tak | `MedicalWebPage` (ból, urazy) albo `Article` (plany, pozostałe filmy) |
| `film` | film i plan | 11 znaków z adresu filmu na YouTube (to, co jest po `v=`) |
| `tytul_filmu` | nie | Tytuł filmu na YouTube (do opisu miniatury) |
| `czas_filmu` | film | Długość filmu w minutach |
| `pdf` | plan i pacjent | Nazwa pliku na stronie, np. `rozgrzewka-barkow.pdf` |
| `pdf_zrodlo` | plan i pacjent | Dokładna nazwa oryginału w folderze `Materiały edukacyjne` |
| `pdf_stron` | nie | Liczba stron PDF |
| `playlista` | nie | Playlista z bazy ćwiczeń dla linku „Zobacz ćwiczenia w bazie”: `power`, `mobility`, `plyo`, `upper-body`, `lower-body`, `core` |

## Treść pod polami

```
# Tytuł strony (H1)

Wstęp: jeden lub kilka akapitów.

## Nagłówek sekcji

Akapit. **Pogrubienie** i [link](/materialy/inny-material/) działają (link do innego materiału wystarczy podać bez tematu, strona sama dopisze właściwy adres).

- punkt listy
- punkt listy

## Najczęstsze pytania

**Pytanie?**
Odpowiedź.

## Ważne

Tekst ramki „Ważne”.
```

- Sekcja o nazwie zaczynającej się od „Najczęstsze pytania” staje się rozwijaną listą pytań (i trafia do danych dla Google).
- Sekcja „Ważne” dostaje ramkę.
- Czas czytania liczy się sam: co najmniej 5 minut, a przy dłuższym tekście więcej.

## Ścieżki „Zacznij tutaj”

Ścieżki są w pliku `src/content/materialy.ts`, w liście `paths`. Żeby dodać materiał do ścieżki, dopisz nazwę jego pliku w odpowiednim kroku. Pasek „Ścieżka: … · krok 2 z 5” pojawi się na stronie sam.

## Nowy temat (hub)

W pliku `src/content/materialy.ts` dopisz pozycję do listy `hubDefs`: `id` (adres, np. `lokiec`), `name`, `intro`, `title`, `description`, `collab` (`bark`, `uraz` albo `trening`) i `path` (ścieżka pokazywana w hubie). Od tej chwili `temat: lokiec` działa w plikach materiałów. Hub, filtr i licznik pojawią się, gdy temat ma co najmniej jeden materiał.

## Nowy typ materiału

W tym samym pliku dopisz pozycję do `kinds`, np.:

```ts
podcast: { label: 'Podcast', seen: 'Odsłuchane', film: true, pdf: false, cover: 'film' },
```

`film: true` oznacza, że typ wymaga pola `film`, `pdf: true`, że wymaga PDF. Kolor etykiety typu dodaje się w `src/styles/materialy.css` (klasa `.chip--podcast`); bez tego etykieta będzie bez tła.

## Nowa grupa „dla kogo” albo nowe zdanie o współpracy

Lista `audiences` i lista `collabs` w `src/content/materialy.ts`.

## Opinie wideo i certyfikaty

- Opinie wideo: pliki w `public/video/opinie/` (film `.mp4` i miniatura `.webp` o tej samej nazwie) + wiersz w `src/content/opinie-wideo.ts`.
- Certyfikaty: listy `certs` i `certsRest` w `src/content/fizjo.ts`. Ta sama lista pokazuje się na stronie Fizjoterapia i na /o-mnie. Pozycja bez skanu ma puste czwarte pole.
