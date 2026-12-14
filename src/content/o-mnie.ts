// Strona /o-mnie. Teksty właściciela (16.11.2026), wklejone bez zmian.
// Media: public/img/o-mnie (zdjęcia AVIF + WebP) i public/video/o-mnie (krótkie filmy bez dźwięku + klatka-plakat).
// Przygotowanie mediów z oryginałów: sh tools/media-o-mnie.sh

export type Media =
  | { t: 'photo'; file: string; alt: string; cap?: string; w: number; h: number }
  | { t: 'video'; file: string; alt: string; cap?: string; w: number; h: number };
export type Part = string | { list: string[] };

export const about = {
  title: 'O mnie | Jakub Urbańczyk, fizjoterapeuta i trener | ClimbKuba', // tytuł w Google: propozycja, do potwierdzenia
  // opis w Google: pierwsze zdania wstępu właściciela
  description: 'Jestem Kuba. Fizjoterapeuta, trener przygotowania motorycznego i wspinacz. Na co dzień pracuję głównie z barkami i z urazami wspinaczkowymi, a rehabilitację łączę z treningiem.',
  h1: 'O mnie',
  intro: 'Jestem Kuba. Fizjoterapeuta, trener przygotowania motorycznego i wspinacz. Na co dzień pracuję głównie z barkami i z urazami wspinaczkowymi, a rehabilitację łączę z treningiem. Moja droga do tego miejsca nie była prosta i to ona najbardziej ukształtowała to, jak dziś pracuję.',
  stages: [
    {
      id: 'silownia', year: '2017–2025', title: 'Od siłowni do fizjoterapii',
      parts: [
        'W 2017 roku zacząłem trenować na siłowni, na początku dość chaotycznie. Szybko zrozumiałem, że jeśli chcę efektów, muszę zacząć rozumieć, co robię. W liceum wybrałem profil biologiczno-chemiczny, bo już wtedy wiedziałem, że chcę studiować fizjoterapię. Studiowałem na Wydziale Fizjoterapii AWF im. Jerzego Kukuczki w Katowicach.',
      ] as Part[],
      media: [
        { t: 'video', file: 'poczatki-silownia', alt: 'Podciąganie na drążku w ogródku', w: 540, h: 960 },
        { t: 'photo', file: 'magister', alt: 'Jakub Urbańczyk z dyplomem magistra fizjoterapii przy pomniku Jerzego Kukuczki, 2025', cap: 'Dyplom magistra fizjoterapii · 2025', w: 1080, h: 1440 },
      ] as Media[],
    },
    {
      id: 'trojboj', year: '', title: 'Trójbój, szpital i powrót',
      parts: [
        'Wkręciłem się w trójbój siłowy. Zrobiłem kurs trenera personalnego i instruktora trójboju, a przez kilka lat trenowałem cztery razy w tygodniu po kilka godzin. Tam nauczyłem się, jak progresja obciążeń wygląda w praktyce, a nie tylko w teorii.',
        'Potem przyszły trudniejsze momenty. Najpierw pandemia, a niedługo później szpital i operacja wyrostka. Przez dwa miesiące mogłem tylko spacerować. Do treningu wróciłem po ponad pół roku, a po kolejnych trzech miesiącach pobiłem swój rekord w martwym ciągu. Mimo to trening przestał dawać mi satysfakcję i poczułem wypalenie sportowe.',
      ] as Part[],
      media: [
        { t: 'video', file: 'trojboj', alt: 'Przysiad na zawodach trójboju siłowego', cap: 'Przysiad na zawodach', w: 576, h: 720 },
        { t: 'video', file: 'martwy-ciag-200kg', alt: 'Martwy ciąg 200 kg', cap: 'Martwy ciąg 200 kg', w: 540, h: 1004 },
      ] as Media[],
    },
    {
      id: 'nowa-droga', year: '', title: 'Nowa droga',
      parts: [
        'Zacząłem szukać dalej: przygotowanie motoryczne, sprinty, dwubój olimpijski. Szkoliłem się z przygotowania motorycznego i to dziś pozwala mi przygotowywać bark i palce na realne wymagania sportu, zamiast przepisywać tylko proste ćwiczenia z gumą.',
        'W tym samym czasie zakochałem się dwa razy: w dziewczynie, która dziś jest moją narzeczoną, i we wspinaczce. Z czasem wspinanie stało się moim głównym sportem, dlatego dobrze wiem, z czym mierzy się wspinacz, który wraca po kontuzji.',
      ] as Part[],
      media: [
        { t: 'video', file: 'poczatki-scianka', alt: 'Początki na ściance boulderowej', w: 540, h: 810 },
      ] as Media[],
    },
    {
      id: 'fizjoterapia', year: '2025', title: 'Fizjoterapia, która patrzy szerzej',
      parts: [
        'Na studiach chciałem czegoś więcej niż dyplom magistra. Chciałem być fizjoterapeutą, który myśli krytycznie i szeroko, i który patrzy na człowieka i jego historię, a nie tylko na objawy. Za tym stoi mnóstwo literatury naukowej i praca po 3–4 godziny dziennie. Tak zbudowałem fundamenty, które dziś pomagają mi odróżniać chwilowe trendy od rzeczy, które naprawdę mają sens.',
        'W 2025 roku sporo czasu poświęciłem na naukę o barku:',
        { list: [
          'Ukończyłem kurs online Athletic Shoulder (Level 1 i 2) Bena Ashwortha. Ben jest fizjoterapeutą i trenerem, pracuje z elitarnymi sportowcami z dyscyplin, a jego test siły barku (ASH test) jest używany przez sportowców na całym świecie. Od niego nauczyłem się, jak testować i trenować bark tak, żeby był gotowy na wymagania sportu, a nie tylko „przestał boleć”.',
          'Byłem na VI Zjeździe Polskiego Towarzystwa Artroskopowego (PTArtro) w Krakowie, żeby lepiej rozumieć, jak na problemy barku patrzą ortopedzi i kiedy leczenie operacyjne ma sens.',
          'Ukończyłem szkolenie „The Shoulder: Theory & Practice” prowadzone przez Jeremy\'ego Lewisa, fizjoterapeutę i badacza, który od lat zajmuje się bólem barku i jest jednym z najbardziej cytowanych badaczy w tej dziedzinie.',
        ] },
        'Z każdego z tych miejsc wyniosłem ten sam wniosek: w pracy z bólem nie ma prostych i szybkich odpowiedzi.',
      ] as Part[],
      media: [
        { t: 'photo', file: 'jeremy-lewis', alt: 'Jakub Urbańczyk z certyfikatem i Jeremy Lewis po szkoleniu „The Shoulder: Theory & Practice”', cap: 'Jeremy Lewis', w: 1080, h: 1440 },
      ] as Media[],
    },
    {
      id: 'medycyna-wspinaczkowa', year: '2026', title: 'Medycyna wspinaczkowa',
      parts: [
        'Osobą, która najbardziej zaszczepiła we mnie pasję do medycyny wspinaczkowej, jest prof. Volker Schöffl. To ortopeda i lekarz medycyny sportowej z Bambergu, jeden z pionierów medycyny wspinaczkowej. Jest współautorem dużej części najważniejszych badań i zaleceń medycznych dotyczących urazów wspinaczy, a razem ze swoim zespołem wydał podręcznik „Climbing Medicine: A Practical Guide”. Od niego nauczyłem się najwięcej.',
        'W 2026 roku pojechałem do niego na międzynarodowe szkolenie z medycyny wspinaczkowej we Frankenjurze. Byłem tam jedynym Polakiem. Na sali siedzieli trenerzy, fizjoterapeuci i lekarze z całego świata, w tym osoby pracujące z kadrami narodowymi. Wyjazd w pojedynkę był dla mnie dużym wyjściem ze strefy komfortu, ale też ogromną frajdą: mogłem uczyć się od jednej z osób, które zbudowały tę dziedzinę, na szkoleniu na najwyższym światowym poziomie.',
        'Na tym samym szkoleniu poznałem dr. Tylera Nelsona z Camp 4 Human Performance (C4HP) w Salt Lake City. Od dawna uczę się z jego materiałów o treningu wspinaczy i prowadzeniu urazów wspinaczkowych, więc możliwość porozmawiania z nim na żywo i wymiany doświadczeń z pracy z pacjentami była dla mnie dużym przeżyciem.',
      ] as Part[],
      media: [
        { t: 'photo', file: 'volker-schoffl', alt: 'Prof. Volker Schöffl i Jakub Urbańczyk we Frankenjurze', cap: 'Prof. Volker Schöffl', w: 1080, h: 1440 },
        { t: 'photo', file: 'tyler-nelson', alt: 'Dr Tyler Nelson i Jakub Urbańczyk we Frankenjurze', cap: 'Dr Tyler Nelson', w: 1080, h: 1440 },
      ] as Media[],
    },
  ],
  // Etap 6: bez zdjęcia, z listą certyfikatów (ten sam komponent co w „Poznaj mnie”)
  now: {
    id: 'dzis', title: 'Jak dziś pracuję',
    lead: 'Rozumiem Cię jak sportowiec i pracuję z Tobą jak klinicysta. W praktyce oznacza to, że:',
    items: [
      'przygotowuję bark i urazy wspinaczkowe na realne wymagania sportu,',
      'nie zakazuję Ci sportu, tylko razem ustalamy, jak go modyfikować,',
      'buduję tolerancję na obciążenia, zamiast opierać się na terapii biernej,',
      'myślę długoterminowo, a nie przez pryzmat szybkich rozwiązań.',
    ],
  },
  end: {
    text: 'Jeśli chcesz zrozumieć swój problem i mądrze wrócić do sportu, napisz do mnie.',
    buttons: [
      { label: 'Fizjoterapia', href: '/fizjoterapia/' },
      { label: 'Trening', href: '/trening/' },
      { label: 'Kontakt', href: '/kontakt/' },
    ],
  },
};
