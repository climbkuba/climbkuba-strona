// Teksty strony Fizjoterapia: wyłącznie teksty właściciela (poprawki-strony-fizjo-v4.md, wersja 4, 11 sekcji).
// `todo` = brak faktu lub decyzji właściciela.

// Moduł opinii da się wyłączyć jednym ruchem (dokument 01).
export const fizjoReviewsOn = true;

export const fizjo = {
  seo: {
    title: 'Fizjoterapia barku Katowice i online | Jakub Urbańczyk, ClimbKuba',
    description: 'Fizjoterapeuta pracujący głównie z barkami i urazami wspinaczkowymi. Konsultacja 1 h lub 2 h w Katowicach i online. Ćwiczenia zamiast terapii manualnej.',
    h1: 'Fizjoterapia barku w Katowicach i online',
  },
  // Teksty kafelka i sekcji YouTube na stronie głównej
  home: {
    doorQ: 'Bark ogranicza Twój trening lub wspinanie?',
    doorCta: 'Umów wizytę',
    yt: 'Jeśli wizyta nie jest dla Ciebie na tym etapie, zajrzyj do darmowych materiałów na moim kanale na YouTube albo napisz do mnie.',
  },
  hero: {
    over: 'MGR JAKUB URBAŃCZYK · FIZJOTERAPEUTA',
    headline: ['Bark ogranicza', 'Twój trening', 'lub wspinanie?'],
    text: [
      'Jestem fizjoterapeutą i pracuję z barkami oraz urazami wspinaczkowymi. Najczęściej trafiają do mnie osoby, które mimo rehabilitacji nadal nie wróciły w pełni do swojego poziomu sportowego, albo takie, którym nowa dolegliwość uniemożliwiła realizowanie swojej pasji.',
    ],
    cta: 'Zarezerwuj termin',
    cta2: 'Poznaj mnie',
    under: 'Katowice i online · konsultacja 1 h lub 2 h',
  },
  who: {
    title: 'Dla kogo jest ta wizyta',
    a: {
      intro: 'Jeśli jesteś wspinaczem, trenujesz na siłowni, uprawiasz sporty walki albo sporty rakietowe, a bark:',
      items: [
        'boli lub coś w nim przeskakuje podczas wyciskania, podciągania albo ruchów nad głową',
        'ogranicza Twój progres mimo regularnego, ciężkiego treningu',
        'po długiej rehabilitacji nadal nie daje Ci pewności w sporcie i obawiasz się o niego',
        'przy zwiększeniu intensywności treningów dolegliwości wracają dokładnie takie same',
      ],
    },
    b: {
      intro: 'Jeśli się wspinasz, znam specyfikę wspinania i pracuję też z urazami wspinaczkowymi. Przychodzą do mnie osoby, u których:',
      items: [
        'bark zaczyna boleć w przewieszeniu albo przy dynamicznych ruchach typu dyno',
        'uraz troczka pojawił się podczas wspinania na krawądkach',
        'podczas pracy nad projektem cały czas doskwiera ten sam uraz',
        'obawiają się powrotu na ściankę, bo ten sam uraz może wrócić',
        'gdy tylko zaczynają trenować intensywniej, stary uraz znowu się odzywa',
      ],
    },
    confidence: 'Częścią naszej pracy jest odbudowanie Twojej pewności do barku. Chcę, żebyś nie bał się go obciążać w dynamicznych ruchach i w sporcie ani tego, że znowu zacznie boleć, gdy zwiększysz intensywność treningu.',
    process: [
      'W takich sytuacjach nie zawsze pomagają kolejne ćwiczenia.',
      'Często trzeba poukładać cały proces treningowy: dopasować obciążenia w skali tygodnia do Twojej regeneracji i obciążeń w życiu codziennym oraz ustawić tempo progresji.',
    ],
    // Podpisy grafiki: słowa z akapitu powyżej
    graphLabels: ['obciążenia w skali tygodnia', 'tempo progresji'],
  },
  // Cicha wstawka ze screenem wiadomości (cztery miejsca na stronie)
  voiceLabel: 'Głos pacjenta',
  visit: {
    title: 'Jak wygląda wizyta',
    intro: 'Wizyta trwa godzinę albo dwie. Przebieg jest ten sam, różni się czas na rozmowę.',
    // [nazwa, co robimy, co to dla Ciebie znaczy]
    steps: [
      { ic: 'talk', h: 'Wywiad', p: 'Rozmawiamy o historii problemu, Twoim sporcie, dotychczasowym leczeniu i stylu życia: śnie, regeneracji i obciążeniach poza treningiem.', you: 'Widzę pełny obraz, a nie tylko miejsce bólu, i sprawdzam, czy coś nie wymaga dalszej diagnostyki.' },
      { ic: 'exam', h: 'Badanie', p: 'Sprawdzam zakresy ruchu, wykonujemy testy motoryczne i badanie fizykalne.', you: 'Wiemy, na co stać Twoje ciało i co dokładnie ogranicza Cię w sporcie.' },
      { ic: 'learn', h: 'Edukacja', p: 'Tłumaczę, na czym polega Twój uraz.', you: 'Rozumiesz, dlaczego pracujemy w taki, a nie inny sposób, i nie czujesz się zagubiony w procesie.' },
      { ic: 'fork', h: 'Decyzja, co dalej', p: 'Omawiamy możliwe ścieżki z ich plusami i minusami.', you: 'Ja prowadzę proces, a decyzję podejmujemy razem, w oparciu o Twoje preferencje i oczekiwania. Czasem jest nią skierowanie na dalszą diagnostykę.' },
      { ic: 'flag', h: 'Plan na kilka miesięcy', p: 'Układamy proces od miejsca, w którym startujesz, do punktu, do którego chcesz dojść.', you: 'Wychodzisz z konkretnym kierunkiem, zamiast działać w ciemno i kręcić się w kółko z tym samym problemem.' },
    ],
    climbersLabel: 'Dla wspinaczy',
    climbers: [
      { ic: 'peak', t: 'Sam się wspinam, więc znam obciążenia, które działają na Ciebie na ścianie, i wiem, jak je modyfikować.' },
      { ic: 'shield', t: 'Jeśli jest to bezpieczne w Twojej sytuacji, trenujesz mimo urazu. Oceniamy to razem na wizycie.' },
      { ic: 'wall', t: 'Część ćwiczeń zaprogramuję w oparciu o sam trening wspinaczkowy, więc nie wszystko musisz robić poza ścianką.' },
    ],
  },
  reviews: {
    title: 'Opinie osób, z którymi pracuję',
    under: 'Opinie pochodzą z mojego profilu na Facebooku.',
  },
  method: {
    // Nagłówek i kafle: teksty właściciela (17.12.2026), dwie linijki nagłówka jak w jego wersji.
    title: ['Dla kogo nie jest', 'ta współpraca'],
    stages: ['Rehabilitacja', 'Trening', 'Przygotowanie motoryczne'],
    caption: 'Plan zaczyna się od ćwiczeń rehabilitacyjnych i z czasem coraz bardziej przypomina trening w Twoim sporcie.',
    points: [
      { ic: 'refer', h: 'Szukasz masaży albo zabiegów fizykalnych.', t: 'Nie wykonuję ich. Nie pracujemy na kozetce, tylko na sali treningowej. Jeśli taka forma pracy jest dla Ciebie ważna, skieruję Cię do specjalisty, który zrobi to lepiej ode mnie.' },
      { ic: 'clock', h: 'Oczekujesz szybkiej poprawy w dolegliwościach przewlekłych.', t: 'Szybkie efekty czasem się zdarzają, ale bardzo rzadko. Wiele dolegliwości bólowych wymaga kilku tygodni rzetelnej pracy, a czasem dłużej, więc nie obiecuję szybkich efektów.' },
      { ic: 'fork', h: 'Przychodzisz po konkretną terapię.', t: 'Fizjoterapia to nie koncert życzeń. Po diagnostyce przedstawiam Ci możliwe ścieżki zgodne z aktualnymi dowodami naukowymi, razem z plusami i minusami każdego z podejść. Decyzję, co wdrażamy, podejmujemy razem, w oparciu o Twoje preferencje, oczekiwania i stan zdrowia. Nie dostajesz gotowych rozwiązań.' },
    ],
    aLabel: 'W pracy stawiam na',
    // [na co stawiam, łącznik, zamiast czego]
    a: [
      ['edukację', 'zamiast', 'straszenia'],
      ['modyfikację treningu', 'zamiast', 'zakazów'],
      ['współpracę', 'zamiast', 'narzucania schematów'],
      ['jasny plan', 'zamiast', 'chaosu'],
    ],
    close: ['Nie buduję zależności.', 'Buduję Twoją sprawczość.'],
  },
  after: {
    title: 'Co po wizycie',
    intro: 'Po wizycie dobieramy formę pracy do Twojej sytuacji:',
    // [pierwsze słowo, reszta zdania]
    forms: [
      ['samodzielnie,', 'z wizytami kontrolnymi co kilka tygodni'],
      ['razem,', 'na regularnych wizytach stacjonarnych: ćwiczymy pod moim okiem, sprawdzam technikę i dobieramy obciążenia'],
    ],
    goal: [
      'Wybieramy to, czego potrzebujesz i co Ci odpowiada.',
      'Celem jest, żebyś zrozumiał swoje dolegliwości i ich mechanizm i sam potrafił zareagować, jeśli podobny problem wróci.',
    ],
    training: [
      'Gdy nasza rehabilitacja się skończy, możemy płynnie przejść do współpracy treningowej.',
      'Prowadzę przygotowanie motoryczne w sporcie, trening uzupełniający dla wspinaczy oraz rozpiski wspinaczkowe.',
    ],
    cta: 'Zobacz ofertę treningową',
  },
  pricing: {
    title: 'Cennik',
    intro: 'Obie wizyty mają ten sam przebieg: rozmowę, badanie i plan działania. Różnią się tym, ile mamy czasu.',
    items: [
      { h: 'Wizyta fizjoterapeutyczna', meta: '1 h · stacjonarnie / online', price: 220, unit: 'zł', points: ['rozmowa, badanie i plan, co robić dalej', 'dobra na pierwszą wizytę albo kontrolę postępów'] },
      { h: 'Konsultacja specjalistyczna', meta: '2 h · stacjonarnie / online', price: 400, unit: 'zł', points: ['ten sam przebieg, z czasem na spokojne omówienie wszystkiego bez pośpiechu', 'przydaje się, gdy problem jest przewlekły lub złożony albo dojeżdżasz z daleka'] },
    ],
    hint: 'Nie wiesz, którą wybrać? Zacznij od wizyty godzinnej.',
  },
  book: {
    title: 'Umów wizytę',
    text: 'Wybierz termin w kalendarzu i zaznacz wizytę godzinną albo dwugodzinną. W opisie napisz kilka słów o swoim problemie. Potwierdzenie dostaniesz mailem. Wizytę online umawiamy dopiero po krótkim kontakcie ze mną (szczegóły pod kartą „Online”).',
    // Kalendarz Google (strona rezerwacji): osadzany dopiero po zgodzie w banerze cookies
    calendar: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1q-tQh0MMnFhe1ykc1YePfpNgpf8QX77AIexNo2Vjov1HOI9gWeqO82n1NFX5V8RoIl7VPJl76',
    placesLabel: 'Gdzie się spotykamy',
    mapsLabel: 'Google Maps',
    // Linki do Google Maps (wyszukiwanie po nazwie i adresie), otwierane w nowej karcie, bez osadzania mapy
    places: [
      { h: 'Altus Fitness', p: 'ul. Uniwersytecka 13, Katowice (budynek Altus, II piętro)', q: 'Altus Fitness, Uniwersytecka 13, Katowice' },
      { h: 'Limbo Bouldering', p: 'ul. Piotrowicka 90, Katowice', q: 'Limbo Bouldering, Piotrowicka 90, Katowice' },
      { h: 'Blo Katowice', p: 'ul. Karoliny 18, Katowice', q: 'Blo Katowice, Karoliny 18, Katowice' },
    ],
    placesNote: 'Do wszystkich trzech miejsc wejdziesz na kartę Medicover Sport lub Multisport. Cena wizyty nie obejmuje wejścia do obiektu, więc bez karty wejście do obiektu opłacasz samodzielnie.',
    online: { h: 'Online', p: 'Wideorozmowa przez Google Meet.' },
    // Tekst przygotowany z prawnikami: dokładnie, bez skracania i przeredagowywania.
    onlineInfo: {
      title: 'Ważne przed rezerwacją wizyty online',
      blocks: [
        { h: 'Najpierw kontakt ze mną', p: ['Zanim zarezerwujesz wizytę online, napisz do mnie na Instagramie (@climbkuba) lub na WhatsAppie albo zadzwoń: 609 001 436. W krótkiej rozmowie ustalimy, czy Twój problem da się zdiagnozować i czy mogę wydać odpowiednie zalecenia w formie zdalnej. Termin umawiamy dopiero potem. Chcę uniknąć sytuacji, w której rezerwujesz wizytę online, a już na jej początku muszę Ci powiedzieć, że potrzebna jest wizyta stacjonarna albo dodatkowe badania.'] },
        { h: 'Ograniczenia wizyty online', list: ['Nie wykonam badania fizykalnego własnymi rękami.', 'Ocena opiera się na wywiadzie, na badaniu, które wykonasz samodzielnie według moich wskazówek, oraz na dostarczonej dokumentacji medycznej i wynikach badań obrazowych.'], p: ['Przed wizytą mogę poprosić Cię o dokumentację albo o wykonanie badań obrazowych (np. USG, rezonans).'] },
        { h: 'Kiedy zalecę wizytę stacjonarną', p: ['Jeśli w trakcie wizyty okaże się, że zdalnie nie da się rzetelnie ocenić problemu, przerwę ją i zalecę wizytę stacjonarną albo poszerzenie diagnostyki.'] },
        { h: 'Tylko dla osób pełnoletnich', p: ['Nie prowadzę wizyt online z osobami poniżej 18 roku życia.'] },
        { h: 'Nagłe objawy i świeże urazy', p: ['Jeśli masz nagły, silny ból, drętwienie lub osłabienie kończyny, utratę czucia albo wyraźną utratę funkcji, podejrzewasz złamanie lub jesteś świeżo po ostrym urazie, nie czekaj na wizytę online. W takiej sytuacji rekomenduję wizytę u lekarza albo na SOR. Jeśli nie masz pewności, co wybrać, skontaktuj się ze mną, a powiem Ci, czy wizyta online ma w Twoim przypadku sens, czy lepiej od razu iść na wizytę stacjonarną.'] },
      ],
    },
  },
  faq: [
    {
      group: 'Zakres pracy',
      items: [
        { q: 'Czy pracuję tylko z barkiem?', a: 'Pracuję głównie z barkiem i z urazami wspinaczkowymi, ale zajmuję się też innymi przeciążeniowymi kontuzjami sportowymi, na przykład kolana, biodra, kręgosłupa czy stopy. Jeśli problem wymaga innego specjalisty, powiem Ci o tym na wizycie.' },
        { q: 'Czy to podejście jest dla mnie, jeśli nie jestem zawodowym sportowcem?', a: 'Tak. Pracuję z osobami, które trenują rekreacyjnie, chodzą na siłownię, wspinają się dla przyjemności albo wracają do aktywności po urazie. Liczy się to, jakie obciążenia chcesz znów tolerować, a nie poziom sportowy.' },
        { q: 'Czy prowadzę konsultacje treningowe i rozpisuję plany treningowe?', a: 'Tak, prowadzę trening i przygotowanie motoryczne. Opisałem to na osobnej stronie Trening.', link: { href: '/trening/', label: 'Trening' } },
      ],
    },
    {
      group: 'Model współpracy',
      items: [
        { q: 'Czy realizuję tylko 2-godzinne konsultacje?', a: 'Nie. Możesz umówić wizytę godzinną (220 zł) albo dwugodzinną (400 zł). Obie mają ten sam przebieg, różnią się czasem. Dwie godziny przydają się przy przewlekłym lub złożonym problemie albo gdy dojeżdżasz z daleka.' },
        { q: 'Czy 2 godziny to nie za dużo na jedną wizytę?', a: 'Dwie godziny dają czas, żeby bez pośpiechu porozmawiać o historii urazu, treningu i stylu życia, wykonać badanie i ustalić plan. Jeśli wolisz zacząć krócej, wizyta godzinna ma ten sam przebieg w krótszej formie.' },
        { q: 'Ile wizyt będzie potrzebnych?', a: 'To zależy od problemu, Twojego sportu i tego, jak pracujesz samodzielnie. Po pierwszej wizycie ustalamy plan i wspólnie wybieramy, jak często się spotykamy (od kontroli co kilka tygodni po regularne spotkania). Nie podaję z góry liczby wizyt.' },
        { q: 'Czy jeśli mam ból od dawna, jedna konsultacja ma w ogóle sens?', a: 'Na jednej wizycie ustalamy, co się dzieje i co robić dalej, więc zawsze masz z niej plan. Czy jedna wizyta wystarczy, zależy od problemu. Nie obiecuję, że po jednym spotkaniu coś się zmieni, obiecuję rzetelną ocenę i konkretny plan.' },
        { q: 'Co jeśli podczas konsultacji okaże się, że to nie jest problem przeciążeniowy?', a: 'Wtedy mówię to wprost i wskazuję dalszą drogę, na przykład dodatkową diagnostykę albo konsultację lekarską. Decyzja o drodze zachowawczej czy dalszej diagnostyce jest częścią wizyty.' },
      ],
    },
    {
      group: 'Online i stacjonarnie',
      items: [
        { q: 'Czy problem można przeanalizować online?', a: 'Wiele rzeczy można ocenić zdalnie: wywiad, testy ruchowe, sposób ćwiczenia, obciążenia treningowe. Online sprawdza się dobrze, gdy dojazd jest trudny albo gdy pracujemy już nad planem. Jeśli uznam, że potrzebne jest badanie na żywo albo dodatkowa diagnostyka, powiem Ci o tym.' },
        { q: 'Jak wygląda konsultacja online?', a: 'To wideorozmowa przez Google Meet. Przechodzimy przez wywiad, testy ruchowe wykonywane przed kamerą i plan. Zanim zarezerwujesz termin, napisz do mnie albo zadzwoń, żebyśmy ustalili, czy Twój problem da się ocenić zdalnie. Ważne informacje o wizytach online znajdziesz w sekcji „Umów wizytę”.' },
        { q: 'Czy rehabilituję pacjentów po operacjach?', a: 'Tak, pracuję z pacjentami po operacjach ortopedycznych, ale stacjonarnie. Online jest to możliwe tylko wyjątkowo, po wcześniejszej rozmowie i wspólnym ustaleniu, że taki format Ci odpowiada.' },
        { q: 'Czy muszę przestać trenować na czas rehabilitacji?', a: 'Zazwyczaj nie. Zamiast zakazów modyfikujemy trening: dobieramy ćwiczenia i obciążenie tak, żeby trenować dalej tam, gdzie to możliwe. Decyzję, co zmienić, podejmujemy na wizycie, po badaniu.' },
        { q: 'Dlaczego nie stosuję terapii manualnej ani fizykoterapii?', a: 'Pracuję ćwiczeniami, bo to one przygotowują ciało na obciążenia, które masz w sporcie. Terapia manualna i zabiegi nie są częścią mojej oferty. Jeśli uznam, że w Twojej sytuacji potrzebne jest coś, czego nie robię, powiem Ci o tym.' },
      ],
    },
    {
      group: 'Organizacyjne',
      items: [
        { q: 'Gdzie odbywają się wizyty stacjonarne?', a: 'W Katowicach, w trzech miejscach: Altus Fitness (ul. Uniwersytecka 13, budynek Altus, II piętro), Limbo Bouldering (ul. Piotrowicka 90) i Blo Katowice (ul. Karoliny 18). Do wszystkich wejdziesz na kartę Medicover Sport lub Multisport. Cena wizyty nie obejmuje wejścia do obiektu, więc bez karty wejście do obiektu opłacasz samodzielnie.' },
        { q: 'Jak umówić się na wizytę?', a: 'Przez kalendarz na tej stronie. Wybierasz termin, podajesz dane i krótko opisujesz, czego dotyczy wizyta. Po rezerwacji dostajesz potwierdzenie mailem. Jeśli wolisz inaczej, napisz do mnie na Instagramie, WhatsAppie albo mailem.' },
        { q: 'Jaka jest forma płatności?', a: 'Przelew po wizycie.' },
      ],
    },
  ],
  about: {
    title: 'Poznaj mnie',
    text: [
      'Jestem fizjoterapeutą, trenerem przygotowania motorycznego i aktywnym wspinaczem. Od zakończenia studiów pracuję prawie wyłącznie z barkami i urazami wspinaczkowymi. Sam trenuję i się wspinam, więc dobrze znam frustrację, gdy ciało przestaje tolerować ruchy, które wcześniej były normalne, i utrudnia realizację celów sportowych.',
      'Większość przeciążeniowych problemów nie wynika z jednego błędu. To efekt wielu czynników: sposobu trenowania, progresji, regeneracji i zarządzania obciążeniem. Dlatego patrzę szerzej niż na samo miejsce bólu.',
    ],
    certsLabel: 'Certyfikaty i szkolenia',
    certsMore: 'Pokaż wszystkie',
    // link na końcu sekcji „Poznaj mnie” (Fizjoterapia i Trening)
    more: 'Cała moja historia',
    // [nazwa, prowadzący / organizator / miejsce, rok, plik skanu w public/img/cert albo '' gdy skanu nie ma (wtedy bez ikonki oka)]
    // Ta sama lista jest na stronie Fizjoterapia i na /o-mnie (komponent Certs.astro).
    certs: [
      ['The Shoulder: Theory & Practice (25. edycja)', 'Jeremy Lewis PhD FCSP, Kraków', '2025', 'the-shoulder'],
      ['Athletic Shoulder, Level 1 i 2 (kurs online)', 'Ben Ashworth, Athletic Shoulder', '2025', ''],
      ['VI Zjazd Polskiego Towarzystwa Artroskopowego', 'Kraków', '2025', 'zjazd-pta'],
      ['Sports Medical Course – Sportclimbing and Trailrunning', 'prof. Volker Schöffl, Frankenjura (Niemcy)', '2026', ''],
      ['Plyometrics | Speed | Agility', 'Praktyczna Strona Treningu (Hussars Academy, Katowice)', '2023', 'plyometrics'],
    ],
    certsRest: [
      ['Evidence-Based Medicine for the MSK Clinician', 'Prof. Gordon Guyatt, Shoulder Physio Education (Monthly Mastermind)', '2025', 'ebm-guyatt'],
      ['Kompleks biodrowo-miedniczno-lędźwiowy, kurs dla fizjoterapeutów', 'Rehasport Academy', '2025', 'rehasport'],
      ['Principles Over Protocols: Deconstructing the “Why” of Exercise Prescription', 'Prof. Phil Glasgow, Shoulder Physio Education (Monthly Mastermind)', '2026', 'principles-over-protocols'],
      ['Surgical Effectiveness: Perception vs Reality', 'Prof. Ian Harris, Shoulder Physio Education (Monthly Mastermind)', '2026', 'surgical-effectiveness'],
      ['Pain: A Contemporary Account', 'Prof. Lorimer Moseley, Shoulder Physio Education (Monthly Mastermind)', '2025', 'pain-moseley'],
      ['Next Generation Performance International Conference', 'Kraków', '2026', 'ngp-2026'],
      ['Modern Manual Therapy', 'Prof. Roger Kerry, Shoulder Physio Education (Monthly Mastermind)', '2026', 'modern-manual-therapy'],
      ['Trening progowy: przesuwanie granicy zmęczenia', 'Praktyczna Strona Treningu', '2025', 'trening-progowy'],
      ['Statystyka w badaniach naukowych (webinar)', 'Praktyczna Strona Treningu', '2025', 'statystyka'],
      ['Flexibility & Mobility', 'Praktyczna Strona Treningu (Hussars Academy, Katowice)', '2024', 'flexibility-mobility'],
      ['Programming | Monitoring | Energy Systems', 'Praktyczna Strona Treningu (Hussars Academy, Katowice)', '2023', 'programming-monitoring'],
      ['Bieganie bez bólu: technika, prewencja, leczenie', 'Biernat Szkolenia, Kraków', '2022', 'bieganie-bez-bolu'],
      ['Ogólnopolska Konferencja Studenckich Kół Naukowych „Zagadnienia kultury fizycznej, fizjoterapii i zdrowia w badaniach młodych naukowców”', 'wystąpienie, Warszawa', '2022', 'konferencja-skn'],
      ['Zdrowa Obręcz Barkowa', 'Marcin Kosowski, Podsztanga.pl', '2020', 'zdrowa-obrecz-barkowa'],
      ['Instruktor Trójboju Siłowego, Poziom II', 'KFD Akademia', '2019', 'instruktor-trojboju'],
      ['Trener Personalny', 'KFD Akademia', '2019', ''],
    ],
  },
  end: {
    ask: 'Masz pytania przed rezerwacją? Napisz na Instagramie.',
    cta: 'Napisz na Instagramie',
    notReady: 'Jeśli wizyta nie jest dla Ciebie na tym etapie, zajrzyj do darmowych materiałów na moim kanale na YouTube.',
    // wspólna sekcja kontaktu na dole każdej strony (komponent Contact.astro)
    contact: { label: 'Kontakt', phoneLabel: 'telefon i WhatsApp', phone: '609 001 436', ig: 'Instagram', igHandle: '@climbkuba', mailLabel: 'e-mail', mail: 'climbkuba@gmail.com', where: 'Online oraz stacjonarnie w Katowicach: Altus Fitness, Limbo Bouldering, Blo' },
    // odnośniki do Materiałów (teksty właściciela, 16.11.2026)
    matBark: { text: 'Chcesz najpierw lepiej zrozumieć swój problem?', link: 'Zajrzyj do materiałów o barku.', href: '/materialy/bark/' },
    matAll: { link: 'Materiały', href: '/materialy/' },
  },
  footer: {
    line: 'Fizjoterapia barku i urazów wspinaczkowych · konsultacje fizjoterapeutyczne i treningowe · Katowice / online',
    docs: 'Regulaminy i dokumenty',
    cookies: 'Ustawienia cookies',
    copy: '© 2026 ClimbKuba',
  },
};
