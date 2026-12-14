// Jedno miejsce na teksty, ceny i licznik miejsc.
// Wszystkie teksty pochodzą od właściciela (PDF-y oferty, dokumenty 00–06) i są wklejone bez zmian.
// Braki oznaczone jako PLACEHOLDER (null) – wypełnia właściciel.

export const site = {
  name: 'CLIMBKUBA',
  instagram: 'https://www.instagram.com/climbkuba/',
  youtube: 'https://www.youtube.com/@climbkuba',
  facebook: 'https://www.facebook.com/profile.php?id=61578811006865&locale=pl_PL',
  // PLACEHOLDER: link do kalendarza Google (rezerwacja fizjo) – do uzupełnienia
  calendarUrl: null as string | null,
  // Formularz Tally (zgłoszenie do programu). Do adresu dopisywany jest parametr zrodlo.
  tallyUrl: 'https://tally.so/r/Ge9jyQ' as string | null,
  // Adres osadzenia formularza (ładowany dopiero po zgodzie w banerze cookies)
  tallyEmbed: 'https://tally.so/embed/Ge9jyQ?alignLeft=1&transparentBackground=1&dynamicHeight=1',
  tallyTitle: 'Zgłoszenie do programu treningowego',
};

// Licznik wolnych miejsc: ręczny. Pokazuj tylko prawdziwe liczby.
// Wartości z pliku poprawki-strony-trening.md (12.11.2026). null = nie pokazuj liczby.
export const spots = {
  '1:1': { free: 4, total: 5 },
  hybryda: { free: 6 as number | null, total: 8 },
  online: { free: 2 as number | null, total: 5 },
};

export const videos = [
  { id: '5omHGvj_VXI', title: 'Wzmocnij barki na ściance (bez siłowni)' },
  { id: 'deLpsq1WiNY', title: 'Pogoń za progresem we wspinaczce, o czym warto pamiętać!' },
  { id: 'HEYJh6UtNDE', title: 'Urazy troczków - wszystko co musisz wiedzieć!' },
];
// Duży kafel z filmem na stronie Fizjoterapia (pod „Dla kogo”)
// nagłówek sekcji z filmami (tekst właściciela: tytuł 4. kafla na stronie głównej; dodany jako nagłówek po uwagach kolegi)
export const wiedzaTitle = 'KORZYSTAJ Z DARMOWEJ WIEDZY';
// Kafel 2 w menu strony głównej; ten sam nagłówek i opis są w sekcji zgłoszenia na podstronie Kontakt (prośba właściciela, 15.12.2026)
export const trenujmyRazem = {
  t: 'TRENUJMY RAZEM',
  d: 'Chcesz trenować pod okiem kogoś, kto zna się i na treningu, i na barkach, i rozumie Twój sport? Wypełnij krótki formularz. Przeczytam go, a potem napiszę do Ciebie i pogadamy, jak mogłoby to u Ciebie wyglądać.',
};

export const fizjoFeatureVideo = { id: '5omHGvj_VXI', title: 'Wzmocnij barki na ściance (bez siłowni)' };

export const trening = {
  // Sekcja 1 (hero)
  hero: {
    for: 'DLA WSPINACZY, KTÓRZY ŁĄCZĄ TRENING Z PRACĄ I WYJAZDAMI, A NIE TRENUJĄ JAK ZAWODOWCY',
    lines: ['BUDUJ', 'FORMĘ ŻYCIA', 'W SKALE,'],
    serif: 'zamiast cofać się przez przeciążenia.',
    lead: 'Plan od fizjoterapeuty i trenera, który sam się wspina. Ustawiony pod twoje życie i zmieniany od razu, gdy coś zaczyna boleć.',
    modeStat: 'Stacjonarnie w Katowicach',
    modeOnline: 'Online',
    cta: 'Rozpocznij współpracę',
    cta2: 'Cennik',
    // linijka pod każdym przyciskiem "Rozpocznij współpracę"
    safeStat: 'Zaczynasz od treningu wstępnego bez zobowiązań.',
    safeOnline: 'Zaczynasz od 4 tygodni bez zobowiązań.',
  },
  // Sekcja 2
  start: {
    label: 'PUNKT WYJŚCIA',
    title: 'GDZIE ZWYKLE ZACZYNASZ',
    text: 'Trenujesz na czuja. Robisz rozpiski youtuberów i zawodowych wspinaczy albo to, co usłyszałeś od znajomego, ale nic z tego nie pasuje do twojego tygodnia. Nie wiesz, na czym się skupić: na palcach, na sile czy na samym wspinaniu. Dokładasz kolejne rzeczy, aż się przeciążasz, a po przerwie zaczynasz od początku.',
  },
  // Sekcja 3
  change: {
    label: 'PROCES',
    title: 'JAK TO ZMIENIAMY',
    items: [
      { h: 'Trenujesz tak ciężko, na ile pozwala ci regeneracja.', p: 'Obciążenie dobieramy do twojej pracy, stresu, snu i diety. W dobry dzień dokładasz, a po ciężkiej nocy wiesz, jak zwolnić i dalej iść do przodu.' },
      { h: 'Wszystko w jednym planie.', p: 'Trening siłowy, wzmacnianie palców, mobility i elementy treningu wspinaczkowego, ułożone tak, żeby pasowały do twojego wspinania, treningów na sekcji, innych sportów i wyjazdów.' },
      { h: 'Gdy coś zaczyna boleć, zmieniamy plan.', p: 'Od razu modyfikujemy albo wymieniamy ćwiczenie, żebyś w miarę możliwości trenował dalej, zamiast zaczynać od zera.' },
    ],
  },
  // Sekcja 4 (przykładowe jednostki)
  sessions: {
    label: 'JAK WYGLĄDA PLAN',
    title: 'PRZYKŁADOWE JEDNOSTKI TRENINGOWE',
    text: 'Trzy prawdziwe jednostki z planów moich podopiecznych, pokazane w schematyczny sposób. Tak w praktyce może wyglądać plan, na którym będziesz progresować w najbliższych miesiącach. Każdy plan układam indywidualnie pod twoje potrzeby i realia, a to są przykłady jego ramy. Kliknij, żeby rozwinąć.',
    hint: 'Kliknij, aby rozwinąć',
    cols: ['Ćwiczenie', 'Dawka', 'Po co'],
    note: 'W planie do każdego ćwiczenia jest podlinkowany film z instrukcją techniki i opis metody treningowej.',
    items: [
      {
        name: 'Ścianka · siła',
        intro: 'Sesja siłowa na boulderingu, pierwszy tydzień planu. Zaczynamy od wspinania, a trening siłowy dokładamy po nim. To pierwszy blok z Kilterboardem, więc startujemy od trochę większej objętości i niższej intensywności. Z tygodnia na tydzień boulderów będzie mniej, a będą trudniejsze.',
        rows: [
          ['Wall crawl chwytem otwartym (Kilter)', '3 bouldery ok. 6a, po 5 s na każdym chwycie, przerwa 3 min', 'Rozgrzewka i nauka chwytu otwartego, który stosujemy po przebytym urazie palca'],
          ['Ciężkie bouldery na Kilterze', '5 boulderów na RPE 7/10 (ok. 6c i 6c+), max 3 próby na boulder, przerwa 5 min', 'Kształtowanie siły na ściance systemowej. Pełne przerwy, żeby do każdego bouldera podchodzić z pełną intencją i bez kumulowania zmęczenia'],
          ['Podciąganie z ciężarem z pauzą u góry + OHP', 'superseria, 3 × 5 i 3 × 6, zapas 2 powt.', 'Ćwiczenie dobrane pod słabe ogniwo w podciąganiu z ciężarem, czyli górną fazę ruchu. Do tego wyciskanie nad głowę'],
          ['Rings hamstring bridge', '3 × 8 na nogę, zapas 1 powt.', 'Siła tylnej taśmy pod haczenie piętą'],
          ['Podciąganie na kołach gimnastycznych szerokim chwytem', '3 × 10, zapas 1 powt.', 'Siła obręczy barkowej do wspinania w mocnym przewieszeniu'],
          ['Ćwiczenie na mięsień zębaty przedni', '3 × 1 min, przerwa 2 min', 'Akcesoryjna, wytrzymałościowa praca mięśnia zębatego przedniego pod stabilizację łopatki'],
        ],
      },
      {
        name: 'Ścianka · wytrzymałość',
        intro: 'Jedna z trzech sesji w tygodniu w planie wspinacza. Główny akcent to wytrzymałość siłowa na ścianie, a przed nią drugi w tygodniu bodziec na siłę palców.',
        rows: [
          ['Zwis na chwytotablicy, chwyt półotwarty', '5 × 5 s, zapas 2 s, przerwa 3 min', 'Siła maksymalna palców w chwycie półotwartym'],
          ['W przerwach: 5 ćwiczeń mobility bioder', 'superseria w przerwach między zwisami', 'Aktywna, siłowa praca w końcowych zakresach ruchu bioder'],
          ['Interwały wspinaczkowe', '3 serie, w każdej ten sam boulder 2 razy z rzędu, RPE 7/10, 70 do 80 s wspinania, przerwa 6 min', 'Podtrzymanie wytrzymałości siłowej. Czas wysiłku dobrany na podstawie testu wytrzymałości siłowej na dynamometrze. W 3. i 4. tygodniu skracamy przerwę do 5 min'],
          ['Drill pod barki: przestrzał do szerokich pozycji', '5 pozycji na stronę, po 2 powt., przerwa 3 min', 'Drill techniczny na ściance pod obręcz barkową: zadaniowe wchodzenie w szerokie pozycje'],
        ],
      },
      {
        name: 'Siłownia · trening uzupełniający',
        intro: 'Wspinaczka, której priorytetem jesienią i zimą jest budowa siły. Przy okazji pracujemy nad mobilnością bioder i obręczy barkowej, wzmocnieniem brzucha i nauką podciągania.',
        rows: [
          ['Lift-off (podnoszenie ciężaru z ziemi), chwyt półotwarty', '3 × 5, zapas 2 powt., przerwa 3 min', 'Budowa siły palców. Metoda dopasowana do jej poziomu: nie robi jeszcze pełnego zwisu na chwytotablicy, a lift-off zrobi na zwykłej siłowni, bez chwytotablicy'],
          ['W przerwach: 3 ćwiczenia mobility', 'po 2 serie', 'Otwarcie klatki piersiowej, rotacja w odcinku piersiowym i mobilność bioder w pozycji pancake'],
          ['Negatywy na drążku z ciężarem + half-kneeling landmine press', 'superseria, 3 × 5 i 3 × 6, zapas 1 lub 2 powt.', 'Siła we wzorcu podciągania i we wzorcu wyciskania nad głowę'],
          ['Trap bar deadlift', '3 × 5, zapas 2 powt.', 'Siła dołu ciała w najprostszej technicznie wersji martwego ciągu, więc można bezpiecznie dołożyć duży ciężar'],
          ['Front foot elevated split squat', '3 × 8 na stronę, zapas 1 powt.', 'Siłowe mobility: praca pod ciężarem w końcowych zakresach ruchu bioder'],
          ['3 ćwiczenia na obręcz barkową', 'superseria, po 2 serie', 'Stabilizacja obręczy barkowej w pozycjach nad głową i wzmocnienie stożka rotatorów'],
          ['2 ćwiczenia na core, na koniec', 'po 2 serie', 'Rotacja tułowia i siła brzucha'],
        ],
      },
    ],
  },
  // Jedyny odnośnik do Materiałów na stronie Trening: na samym dole, po FAQ (tekst właściciela, 16.11.2026)
  matLink: { text: 'Chcesz najpierw spróbować samodzielnie?', link: 'Zajrzyj do darmowych rozpisek treningowych dla wspinaczy.', href: '/materialy/trening/' },
  // Opinie (nagłówek od właściciela, 30.11.2026)
  proof: { title: 'WSPINACZE, KTÓRZY TRENOWALI W TEN SPOSÓB' },
  // Sekcja 5
  who: {
    label: 'KTO CIĘ PROWADZI',
    title: ['FIZJOTERAPEUTA,', 'TRENER I WSPINACZ'],
    text: 'Jestem fizjoterapeutą i trenerem przygotowania motorycznego. Od 9 lat trenuję na siłowni i sam startowałem w zawodach trójboju siłowego. Wspinam się od 4 lat, boulderowo na poziomie 7a. Prowadzę wspinaczy na poziomie od 7a do 8b na linie i do 7b w boulderingu.',
    recordsLabel: 'MOJE REKORDY',
    records: [
      { n: 200, pre: '', l: 'Martwy ciąg' },
      { n: 60, pre: '+', l: 'DIP' },
      { n: 45, pre: '+', l: 'Podciąganie' },
    ],
  },
  // Sekcja 7 (12 tygodni)
  weeks: {
    label: 'PROCES · 12 TYGODNI',
    title: '12 TYGODNI KROK PO KROKU',
    rolesLabel: 'KTO ZA CO ODPOWIADA',
    me: { h: 'Ja:', p: 'układam plan pod twój tydzień i cele, pilnuję progresji, poprawiam plan, gdy coś nie gra, i uczę cię, jak samemu regulować trening.' },
    you: { h: 'Ty:', p: 'realizujesz plan, uczciwie raportujesz, wysyłasz filmiki z ćwiczeń i wspinania i od razu dajesz znać, gdy coś boli albo zmienia ci się grafik.' },
    checkLabel: 'Punkt kontrolny:',
    // Kafelki procesu (teksty zatwierdzone przez właściciela 4.12.2026, wstawione dosłownie)
    steps: [
      {
        h: 'Start',
        pStat: 'Po treningu wstępnym wypełniasz ankietę, a na spotkaniu startowym (2 h) omawiamy plan i technikę ćwiczeń. Dostajesz arkusz z planem i film do każdego ćwiczenia.',
        pOnline: 'Wypełniasz ankietę, a na spotkaniu startowym online (1,5 h) omawiamy plan i technikę ćwiczeń. Dostajesz arkusz z planem i film do każdego ćwiczenia.',
      },
      {
        tag: 'Tygodnie 1-4', h: 'Wdrożenie', from: 1, to: 4,
        p: 'Uczysz się ćwiczeń i dopasowywania treningu do tego, jak się czujesz danego dnia. Po ciężkim dniu w pracy wiesz, co zmienić, zamiast odpuszczać albo się przetrenować. Gdy coś się przeciąża, od razu zmieniamy ćwiczenie albo dawkę. Pierwszy wyraźny progres pojawia się zwykle w okolicach 3. tygodnia.',
        checkStat: 'plan sprawdzam na wspólnych treningach i od razu poprawiam.',
        checkOnline: 'raport po 2 tygodniach i poprawka planu.',
      },
      {
        tag: 'Tygodnie 5-8', h: 'Rozkręcamy się', from: 5, to: 8,
        p: 'Zaczynasz wychodzić z błędnego koła przeciążeń. Ćwiczenia, w których idziesz do przodu, utrudniamy, a te, w których stoisz w miejscu, zmieniamy. Coraz lepiej sam to oceniasz. Uczysz się odróżniać dzień, w którym warto dołożyć, od dnia, w którym lepiej przystopować i postawić na regenerację, żeby przestać popełniać w kółko te same błędy.',
        check: 'podsumowanie po 4 tygodniach.',
      },
      {
        tag: 'Tygodnie 9-12', h: 'Samodzielność', from: 9, to: 12,
        p: 'W tej części współpracujemy tak, że to Ty coraz częściej decydujesz, kiedy dołożyć, a kiedy odpuścić, a ja potwierdzam, że idziesz w dobrą stronę, albo koryguję. Trenujemy na wysoce intensywnych ćwiczeniach, często na poziomie wymagań Twoich projektów albo wyżej, żeby zbudować ciało, które ma zapas na wymagające ruchy. Poznajesz przy tym sporo rozwiązań treningowych, z których potem korzystasz sam.',
        check: 'podsumowanie po 8 tygodniach.',
      },
    ] as { h: string; tag?: string; from?: number; to?: number; p?: string; pStat?: string; pOnline?: string; check?: string; checkStat?: string; checkOnline?: string }[],
    after: 'Możesz trenować dalej sam albo zaczynamy kolejny blok pod Twój sezon, wyjazd czy projekt. Wariant współpracy możesz wtedy zmienić.',
  },
  // Sekcja 8 (pierwszy krok i bezpieczny start)
  intro: {
    label: 'PIERWSZY KROK',
    titleStat: 'ZACZYNAMY OD TRENINGU WSTĘPNEGO',
    badge: '1 GODZINA · 220 ZŁ · BEZ ZOBOWIĄZAŃ',
    textStat: 'Zanim wejdziesz w 12 tygodni, spotykamy się na jednym treningu. Poznajemy się, robimy tylko te testy, które mają znaczenie dla twojego planu, i trenujemy razem. Dzięki temu wiesz, za co płacisz, a ja układam plan po realnym treningu, a nie na podstawie samej ankiety.',
    stayLabel: 'Co zostaje z tobą:',
    stay: 'wiesz, na czym warto się skupić, i masz ćwiczenia, które razem przerobiliśmy. Zostają z tobą, nawet jeśli nie idziesz dalej.',
    nextLabel: 'Co dalej:',
    next: 'jeśli wchodzisz we współpracę (1:1 albo Hybryda), 220 zł odliczam od pierwszej płatności, a ankietę wypełniasz po treningu wstępnym. Jeśli kończymy, płacisz tylko za tę godzinę.',
    titleOnline: 'ZACZYNAMY OD 4 TYGODNI',
    textOnline: 'Zaczynasz od konsultacji online (1,5 h), na której omawiamy plan i technikę ćwiczeń. Płacisz za pierwsze 4 tygodnie bez zobowiązania i po nich decydujesz, czy zostajesz.',
    safeLabel: 'BEZPIECZNY START',
    safe: [
      { v: 'stat', t: 'Trening wstępny bez zobowiązań, a 220 zł odliczam od pierwszej płatności.' },
      { v: '', t: 'Płacisz za 4 tygodnie bez zobowiązania albo za 12 tygodni z góry. Jeśli zapłacisz z góry i zrezygnujesz, zwracam pieniądze za bloki, których nie zakończyliśmy.' },
      { v: 'stat', t: 'Gdy coś w planie nie gra, poprawiam to na najbliższym treningu.' },
      { v: 'online', t: 'Po 2 tygodniach sprawdzam twój raport i poprawiam plan, jeśli coś nie gra.' },
    ],
  },
  // Sekcja 9 (cennik)
  pricing: {
    label: 'CENNIK',
    titleStat: 'WARIANTY I CENY',
    titleOnline: 'CENA PROGRAMU',
    leadStat: 'Warianty różnią się tym, ile planu robisz sam, a ile pod moim okiem. Pierwsze 4 tygodnie kosztują więcej, bo układam plan od zera, a spotkanie startowe trwa 2 h. Przy 12 tygodniach z góry płacisz mniej i masz zarezerwowane miejsce.',
    leadOnline: 'Pierwsze 4 tygodnie kosztują więcej, bo układam plan od zera, a spotkanie startowe trwa 1,5 h (kolejne konsultacje trwają 1 h). Przy 12 tygodniach z góry płacisz mniej i masz zarezerwowane miejsce.',
    plans: {
      '1:1': {
        name: 'TRENING 1:1',
        features: ['4 treningi 1:1 w bloku, po 1 h', 'w pierwszym bloku jeden z nich to trening startowy (2 h)', 'rozpiski na pozostałe dni treningowe', 'stały kontakt'],
        first: 1150, next: 1000, upfront: 3000, save: 150, week: 250,
      },
      hybryda: {
        name: 'HYBRYDA',
        features: ['2 treningi 1:1 w bloku, po 1 h', 'w pierwszym bloku jeden z nich to trening startowy (2 h)', 'rozpiski na pozostałe dni treningowe', 'stały kontakt'],
        first: 750, next: 600, upfront: 1800, save: 150, week: 150,
      },
      online: {
        name: 'ONLINE',
        features: ['plan treningowy', 'konsultacja co 4 tygodnie', 'raport po 2 tygodniach', 'kontakt w sprawach pilnych'],
        first: 500, next: 400, upfront: 1200, save: 100, week: 100,
      },
    },
    rowFirst: 'Pierwsze 4 tygodnie',
    rowNext: 'Kolejne 4 tygodnie',
    rowUpfront: '12 tygodni z góry',
    spotsStat: 'Wolne miejsca:',
    spotsOnline: 'Wolne miejsca w tym miesiącu:',
    allLabel: 'W każdym wariancie:',
    all: 'arkusz z planem i film do każdego ćwiczenia, analiza twoich filmików z ćwiczeń i wspinania, podsumowanie co 4 tygodnie.',
    introFee: 'Trening wstępny (220 zł) odliczam od pierwszej płatności, także przy 12 tygodniach z góry.',
    rulesLabel: 'Zasady współpracy',
    rules: [
      { v: 'stat', t: 'Trening wstępny (220 zł) opłacasz przed startem, a w pierwszej płatności odliczam go od ceny pierwszego bloku.' },
      { v: '', t: 'Płacisz za 4 tygodnie bez zobowiązania albo za 12 tygodni z góry, jednym przelewem.' },
      { v: 'stat', t: 'Przy płatności za 4 tygodnie wariant możesz zmienić po każdym bloku. Przy płatności za 12 tygodni z góry możesz przejść na wyższy wariant z dopłatą różnicy, a na niższy po zakończeniu programu.' },
      { v: 'online', t: 'Przy płatności za 4 tygodnie po każdym bloku decydujesz, czy zostajesz. Płatność za 12 tygodni z góry obejmuje cały program i rezerwuje ci miejsce.' },
      { v: '', t: 'Na wykorzystanie 12 tygodni masz 6 miesięcy, więc wyjazd albo choroba nie zabierają ci treningów. Jeśli któreś z nas planuje wyjazd lub dłuższą przerwę, daje znać miesiąc wcześniej, a termin wykorzystania programu przedłużamy o czas tej przerwy.' },
      { v: 'stat', t: 'Treningi 1:1 odbywają się w Katowicach. Wejście na siłownię albo ściankę opłacasz samodzielnie.' },
      { v: 'stat', t: 'Trening 1:1 możesz odwołać najpóźniej 24 h przed jego rozpoczęciem, wtedy umawiamy nowy termin. Trening odwołany później albo taki, na który nie przyjdziesz, przepada. Jeśli to ja odwołam trening, zawsze dostajesz nowy termin.' },
      { v: 'stat', t: 'Kontakt przez WhatsApp: odpisuję od poniedziałku do piątku w godz. 10-18, do 24 h w dni robocze.' },
      { v: 'online', t: 'Kontakt przez WhatsApp w sprawach pilnych: odpowiadam do 48 h w dni robocze. Pilne jest wszystko, przez co nie możesz zrealizować planu: wyjazd, zmiana sprzętu albo miejsca treningu, ćwiczenie, które boli, nowy uraz, choroba, zmiana grafiku. Pytania o progres, sen czy technikę zostawiasz na kolejną konsultację.' },
    ],
  },
  // Sekcja 10
  not: {
    label: 'ZANIM NAPISZESZ',
    title: ['DLA KOGO NIE JEST', 'TEN PROGRAM'],
    lead: 'Ten program nie jest dla ciebie, jeśli:',
    items: [
      'szukasz instruktora wspinaczki, który poprowadzi cię na ściance,',
      'wspinasz się na poziomie zawodowym (8c i wyżej),',
      'nie masz dostępu do siłowni albo nie chcesz trenować siłowo,',
      'oczekujesz, że urazy przeciążeniowe miną po pierwszym tygodniu współpracy,',
      'chcesz dostać plan i działać sam, bez raportów i kontaktu ze mną.',
    ],
    close: 'Jeśli chcesz nauczyć się trenować obok pracy i wyjazdów i iść do przodu sezon po sezonie, jesteś w dobrym miejscu.',
  },
  // Sekcja 11
  faq: {
    label: 'FAQ',
    title: 'PYTANIA, KTÓRE SŁYSZĘ NAJCZĘŚCIEJ',
    items: [
      { q: 'Czy pracujesz ze wspinaczami na moim poziomie?', a: 'Prowadzę wspinaczy na poziomie od 7a do 8b na linie i do 7b w boulderingu. Sam wspinam się od 4 lat, boulderowo na poziomie 7a. Na linie nie trenuję, dlatego trening rozpisuję w oparciu o ćwiczenia boulderowe, trening palców, mobility i przygotowanie motoryczne, czyli wszystko, co uzupełnia trening wspinaczkowy. Tak prowadzę wiele osób, które w sezonie wspinają się w skałach na linie, progresują i robią swoje życiówki.' },
      { q: 'Czy trening siłowy nie zaszkodzi mi we wspinaniu? Nie przetrenuję się?', a: 'Wiem, jakie obciążenia dostajesz na ścianie i w skale, więc trening siłowy dokładamy tak, żeby pasował do całego tygodnia. Jeśli po pierwszych tygodniach widać, że jest go za dużo, upraszczamy go i zmniejszamy objętość. Jeśli coś zaczyna się odzywać, zajmuję się tym z perspektywy fizjoterapeuty.' },
      { q: 'Czy nie przybiorę na masie?', a: 'Plan jest nastawiony na siłę, a nie na budowanie mięśni, więc pracujemy na małej objętości w skali tygodnia. Bez nadwyżki kalorycznej przyrost masy jest zwykle bardzo niewielki, o ile w ogóle się pojawi. A jeśli trochę przybędzie, stosunek siły do masy ciała i tak pójdzie w górę, bo stajesz się silniejszy lub silniejsza.' },
      { q: 'Czy plan zgra się z sekcją albo innym sportem?', aStat: 'Patrzę na cały twój tydzień treningowy i na to, jak wygląda twój grafik w pracy. Pod to dobieram objętość i intensywność. Treningi w tygodniu układam tak, żeby jak najmniej się ze sobą kłóciły i żebyś nie był zmęczony przed najważniejszym treningiem tygodnia. Dostajesz jasne instrukcje, co i kiedy modyfikować albo odpuścić. Jeśli coś się nie spina, poprawiamy to na najbliższym treningu.', aOnline: 'Patrzę na cały twój tydzień treningowy i na to, jak wygląda twój grafik w pracy. Pod to dobieram objętość i intensywność. Treningi w tygodniu układam tak, żeby jak najmniej się ze sobą kłóciły i żebyś nie był zmęczony przed najważniejszym treningiem tygodnia. Dostajesz jasne instrukcje, co i kiedy modyfikować albo odpuścić. Jeśli coś się nie spina, poprawiamy to przy pierwszym sprawdzeniu planu.' },
      { q: 'Mam mało czasu. Czy to ma sens?', a: 'Plan układam pod tyle dni i godzin, ile realnie masz. Jeśli zobaczę, że w twoim tygodniu nie ma miejsca na dodatkowy trening siłowy, powiem ci to wprost, zanim zaczniemy współpracę.' },
    ],
  },
  how: {
    label: 'START',
    title: 'JAK ZACZĄĆ',
    limitStat: 'W 1:1 prowadzę maksymalnie 5 osób, a w Hybrydzie 8, bo w prowadzenie każdego wspinacza chcę się zaangażować na 100%.',
    limitOnline: 'Online biorę 5 nowych osób miesięcznie, bo w prowadzenie każdego wspinacza chcę się zaangażować na 100%.',
    spots: [
      { v: 'stat', key: '1:1', t: 'Trening 1:1 · wolne miejsca:' },
      { v: 'stat', key: 'hybryda', t: 'Hybryda · wolne miejsca:' },
      { v: 'online', key: 'online', t: 'Online · wolne miejsca w tym miesiącu:' },
    ],
    question: 'Masz pytanie, którego tu nie poruszyłem? Napisz, odpowiem, zanim podejmiesz decyzję.',
    // Duży przycisk prowadzący na podstronę z formularzem (słowa właściciela)
    formCta: 'Wypełnij formularz',
  },
  // Podstrona z formularzem. Napisy nawigacyjne robocze: do potwierdzenia przez właściciela.
  apply: {
    back: 'Trening',
    home: 'Wróć na stronę główną',
  },
};

// Baner cookies i teksty w miejscu zablokowanych elementów (poprawki-strony-fizjo-v4.md).
// Teksty robocze właściciela, do weryfikacji przez prawnika razem z polityką prywatności.
export const cookies = {
  title: 'Cookies',
  // Ostatnie zdanie wskazuje Politykę prywatności: w banerze staje się linkiem do PDF (src/scripts/consent.ts).
  text: 'Strona korzysta z plików cookies tylko za Twoją zgodą. Po zgodzie wyświetlą się elementy z zewnętrznych serwisów: opinie z Facebooka, kalendarz rezerwacji Google, formularz Tally i filmy z YouTube. Te serwisy mogą zapisywać własne cookies i przetwarzać Twoje dane według swoich zasad. Jeśli odrzucisz zgodę, strona dalej działa, tylko bez tych elementów. Zgodę możesz zmienić w każdej chwili w stopce strony. Szczegóły znajdziesz w Polityce prywatności.',
  accept: 'Akceptuję',
  reject: 'Odrzucam',
  blocked: {
    fb: {
      text: 'Opinie z Facebooka wyświetlą się po zgodzie na cookies. Możesz je też przeczytać bezpośrednio na moim profilu na Facebooku.',
      btn: 'Akceptuję i pokaż opinie',
      link: 'Otwórz profil na Facebooku',
      href: 'https://www.facebook.com/profile.php?id=61578811006865&locale=pl_PL' as string | null,
      hrefTodo: 'link do profilu: do uzupełnienia',
    },
    calendar: {
      text: 'Kalendarz wyświetli się po zgodzie na cookies. Możesz też otworzyć go w nowej karcie i umówić się tam.',
      btn: 'Akceptuję i pokaż kalendarz',
      link: 'Otwórz kalendarz w nowej karcie',
    },
    form: {
      text: 'Formularz wyświetli się po zgodzie na cookies. Możesz też otworzyć go w nowej karcie.',
      btn: 'Akceptuję i pokaż formularz',
      link: 'Otwórz formularz w nowej karcie',
      hrefTodo: 'link do formularza: do uzupełnienia',
    },
    video: {
      text: 'Film wyświetli się po zgodzie na cookies.',
      btn: 'Akceptuję i pokaż film',
      link: 'Obejrzyj na YouTube',
    },
  },
};
