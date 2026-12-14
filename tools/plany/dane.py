# Teksty 8 rozpisek, przepisane słowo w słowo z PDF-ów w „Materiały edukacyjne” (30.11.2026).
# Zmiany tylko w formie (jak we wzorze „Trening siły palców”): bez etykiet nad nagłówkami,
# „Dobrze łączy się z …” jako jeden nagłówek, kropki „·” w wierszach grup zamienione na zwykły tekst.
# Wiersz tabeli: (nr, nazwa, opis pod nazwą, objętość, na co uważać[, 'main'])
#   ('grp', pogrubione, reszta, czy_wyróżnić)   ('lub', nazwa, opis, objętość, na co uważać)

FILM_CALY = 'Cały trening pokazuję na nagraniu'
FILM_KAZDE = 'Każde ćwiczenie pokazuję na nagraniu'
KICKER = 'Darmowy plan treningowy dla wspinaczy'
SUPERSERIA = 'Ta sama cyfra i kolejne litery ({}) oznaczają superserię. Robisz ćwiczenia jedno po drugim, a przerwę dopiero po ostatnim.'
ZAPAS = 'Zostaw w zapasie najwyżej 1–2 powtórzenia. Jeśli po serii zostaje Ci jeszcze 10 powtórzeń w zapasie, ciężar jest za lekki.'
OSOBNY_DZIEN = 'Rób ten trening w osobny dzień, co najmniej raz w tygodniu. Najlepiej dzień po wspinaniu, a nie dzień przed, bo zmęczenie po nim obniży jakość treningu na ścianie.'
TYL_BARKU = ('Ruch może być dowolny. Ważne, żeby tył barku cały czas pracował.')

PLANY = [
# ---------------------------------------------------------------- ROZGRZEWKA PALCÓW
dict(slug='rozgrzewka-palcow-dla-wspinaczy', img='rozgrzewka', nazwa='Rozgrzewka palców',
  yt='https://www.youtube.com/watch?v=Nxk-8swlkUQ', kicker=KICKER, tytul=('Rozgrzewka', 'palców'),
  pod='krótka rozgrzewka przed wspinaniem<br>i treningiem palców',
  dla_kogo=[
    'Wielu wspinaczy poświęca na rozgrzewkę 20 czy 30 minut, które niewiele wnoszą. Sam tak robiłem. Kiedy przestałem, nic się nie zmieniło, poza tym, że zyskałem trochę czasu.',
    'Całe ciało rozgrzejesz, wspinając się po coraz trudniejszych drogach. Z palcami jest trudniej, zwłaszcza na początku, gdy małe krawądki pojawiają się dopiero na trudniejszych drogach. Krótka rozgrzewka na chwytotablicy przygotuje je w spokojnych, kontrolowanych warunkach. Zajmie Ci około 5 minut.',
    'Plan jest przede wszystkim dla początkujących i średnio zaawansowanych. Po rozgrzewce idź się wspinać, zaczynając od łatwych dróg, bo do trudnej wspinaczki najlepiej przygotuje Cię łatwa.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z treningiem na chwytotablicy dla początkujących',
  para='Po rozgrzewce możesz przejść od razu do treningu palców. Oba plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan rozgrzewki', dense=True,
  r_lead='<b>Ćwiczenia jedno po drugim, z minimalnymi przerwami.</b> Cel to podnieść temperaturę palców i pobudzić do pracy każdy z nich, w różnych ustawieniach i na różnych chwytach. Przyda Ci się chwytotablica albo listewki, np. 25 mm i 20 mm.',
  wiersze=[
    ('1', 'Ruchy ślizgowe palców', 'palce jak najbliżej nadgarstka, cały czas w kontakcie z dłonią, potem pełny wyprost', '20 ruchów', 'Ruch jak najbardziej obszerny.'),
    ('2', 'Zginanie palców do trzech pozycji', 'do nasady dłoni, do środka dłoni, a na koniec pełne zgięcie do podstawy palców', 'po 10 w każdej pozycji', 'Przedramiona powinny się już lekko spompować.'),
    ('3', 'Curl na listewce', 'listewka np. 25 mm, nogi na ziemi', '20–30 ruchów, do mocnej pompy', 'Z chwytu otwartego do prawie zamkniętego, z minimalnym oporem.'),
    ('4', 'Pojedyncze palce i dwójka', 'środkowy, serdeczny, mały, wskazujący, potem np. wskazujący ze środkowym', 'po 5 s pchania na każde ustawienie', 'Nogi na ziemi, pchasz w chwyt bez zwisania.'),
    ('5', 'Jednorącz na płytszej listewce', 'np. 20 mm: chwyt półotwarty, otwarty i 3 finger drag', 'po 5 s pchania', 'Powtarzasz, aż do podniesienia temperatury palców'),
    ('6', 'Chwyt zamknięty na małej listewce', '', 'po 5 s pchania', 'Najbardziej intensywna forma chwytu, więc zostaw go na koniec.'),
    ('7', 'Podciąganie na głębszym chwycie', '', 'kilka ruchów', 'Nie liczysz powtórzeń, nie jest to tutaj istotne.'),
    ('8', 'Ściskanie kuli albo oblaka', '', 'kilka mocnych ściśnięć, po 5 s', 'Ściskasz z całej siły całą dłonią.'),
  ],
  z_h='Jak się rozgrzewać',
  zasady=[
    'Intensywność zwiększaj stopniowo, aż palce będą cieplejsze i poczujesz się pewnie na mniejszych chwytach. To odczucie jest subiektywne, więc słuchaj swoich palców.',
    'Wszystkie ćwiczenia na chwytotablicy rób z nogami na ziemi, aktywnie pchając w chwyt. Nie wisisz na nim.',
    'Pracuj w różnych ustawieniach palców, bez siłowania się i nie na 100% siły. Na każdym chwycie i każdym palcu spędź około 5 sekund.',
    'Rozgrzewka ma przygotować palce do obciążeń na ścianie. Nie powinna sama zamieniać się w trening ani Cię zmęczyć.',
    'Jeśli jesteś bardziej zaawansowany, możesz na koniec dorzucić 2–3 krótkie zwisy z oderwanymi nogami.',
    'Na początku przygody ze wspinaniem po rozgrzewce idź od razu na ścianę. Zacznij od klam i oblaków, a potem stopniowo przechodź do mniejszych krawądek i trudniejszych ruchów.'],
  boli_h='Gdy palec boli',
  boli='Rozgrzewka nie powinna boleć. Jeśli ból w palcu pojawia się w trakcie ćwiczenia albo zostaje po treningu, odpuść ten chwyt i zmniejsz obciążenie. Gdy ból nie mija, skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- CHWYTOTABLICA DLA POCZĄTKUJĄCYCH
dict(slug='chwytotablica-dla-poczatkujacych', img='chwytotablica', nazwa='Trening na chwytotablicy dla początkujących',
  yt='https://www.youtube.com/watch?v=-IufDgb8Tqw', kicker='Darmowy plan treningowy dla początkujących', tytul=('Trening na', 'chwytotablicy'), big='1.04em',
  pod='dla początkujących, którzy chcą spokojnie<br>przygotować palce na krawądki',
  dla_kogo=[
    'Na początku wspinasz się głównie po boulderach na łatwiejszych poziomach, a tam przeważają duże chwyty. Krawądki pojawiają się dopiero na trudniejszych drogach, więc palce nie mają kiedy przyzwyczaić się do małych chwytów. Ciało adaptuje się do wyzwań, na które je wystawiasz.',
    'Ostatnio konsultowałem kilku wspinaczy, którzy fajnie progresowali na dynamicznych drogach po dużych chwytach. Gdy zaczęli wspinać się po krawądkach, okazało się, że palce nie były na to gotowe. Ten krótki i mało obciążający trening pomaga załatać tę lukę. Możesz go robić jako element rozgrzewki.',
    'Na efekty trzeba poczekać. Szybki wzrost siły w pierwszych tygodniach to zwykle przyzwyczajenie do samego ćwiczenia, a nie mierzalny progres. Twoim głównym treningiem na tym etapie jest i tak wspinanie i technika.'],
  film_h=FILM_CALY, para_h='Dobrze łączy się z rozgrzewką palców i planem mobility',
  para='Rozgrzewkę zrób przed treningiem, a ćwiczenia mobility wrzuć w przerwy między seriami. Oba plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan na chwytotablicy',
  r_lead='<b>4 serie po 4 powtórzenia, nogi cały czas na ziemi.</b> Jedno powtórzenie to 7 s pchania palcami w chwyt i 3 s przerwy. Między seriami odpoczywasz 3 minuty. Przyda Ci się chwytotablica albo listewka 20–25 mm. Rozpiskę możesz robić przed każdym treningiem, w ramach rozgrzewki.',
  wiersze=[
    ('1', 'Repeatersy z nogami na ziemi', 'izometria pokonująca: aktywnie pchasz palcami w listewkę 20–25 mm, która się nie rusza', '4 serie × 4 powtórzenia (7 s pracy / 3 s przerwy)', 'Nie wisisz na chwycie i nie dokładasz ciężaru.', 'main'),
  ],
  po_tabeli='''
  <h3 class="h3 h3--first">Jedna seria w praktyce</h3>
  <div class="tl">
    <div class="tl__on"><b>7 s</b>pchasz</div><div class="tl__off">3 s</div>
    <div class="tl__on"><b>7 s</b>pchasz</div><div class="tl__off">3 s</div>
    <div class="tl__on"><b>7 s</b>pchasz</div><div class="tl__off">3 s</div>
    <div class="tl__on"><b>7 s</b>pchasz</div><div class="tl__off">3 s</div>
  </div>
  <p class="tl__note">Seria trwa 40 sekund. Potem 3 minuty przerwy, w których możesz zrobić ćwiczenia mobility albo element swojej rozgrzewki.</p>
  <h3 class="h3 h3--next">Cały trening</h3>
  <div class="steps3 steps4">
    <div><b>Seria 1</b><p>4 × 7 s pchania<br>potem 3 min przerwy</p></div>
    <div><b>Seria 2</b><p>4 × 7 s pchania<br>potem 3 min przerwy</p></div>
    <div><b>Seria 3</b><p>4 × 7 s pchania<br>potem 3 min przerwy</p></div>
    <div><b>Seria 4</b><p>4 × 7 s pchania<br>koniec, idziesz na ścianę</p></div>
  </div>
  <p class="tl__note">Całość zajmie Ci około 12 minut.</p>''',
  z_h='Jak wykonywać plan',
  zasady=[
    'Ta rozpiska to małe, regularne dawki bodźca dla palców i inwestycja na długi czas. Na trening siły maksymalnej przyjdzie czas później, o ile w ogóle będzie Ci potrzebny.',
    'Cały trening robisz z nogami na ziemi, bez zwisów i bez dokładania ciężaru. Przez cały czas aktywnie pchasz palcami w chwyt.',
    'Siłę nacisku rozłóż tak, żeby zrobić wszystkie 4 powtórzenia w serii. Jeśli w czwartym jesteś tak spompowany, że palce odmawiają, w kolejnej serii pchaj lżej.',
    'Progres oceniaj na oko i to jest w porządku. Z czasem pchaj w chwyt coraz mocniej, bez obsesji na punkcie liczb.',
    'Celem jest koordynacja palców i oswojenie się z małymi chwytami, w bezpiecznych i kontrolowanych warunkach. Najwięcej siły zostaw na samą wspinaczkę.',
    'Chwytotablica jest tu uzupełnieniem. Główną częścią treningu zostaje wspinanie, technika i nowe ruchy na ścianie.'],
  boli_h='Gdy palec boli',
  boli='Ten trening nie powinien boleć. Jeśli ból w palcu pojawia się w trakcie albo zostaje po treningu, odpuść albo zmniejsz nacisk na chwyty czy wybierz głębsze krawądki. Gdy ból nie mija, skonsultuj się z fizjoterapeutą. Powolna i bezpieczna adaptacja palców zawsze wygrywa z szybkim progresowaniem.'),

# ---------------------------------------------------------------- TRENING SIŁOWY POD BARKI
dict(slug='trening-silowy-barkow-dla-wspinaczy', img='barki', nazwa='Trening siłowy pod barki',
  yt='https://www.youtube.com/watch?v=jdO1-z_ZkkI', kicker=KICKER, tytul=('Trening siłowy', 'pod barki'),
  pod='dla wspinaczy, którzy chcą mieć silne barki<br>na trudne ruchy na ścianie',
  dla_kogo=[
    'Nowoczesny bouldering to wiele skoków, przybloków i kampusowania. Każdy taki ruch mocno obciąża obręcz barkową, dlatego warto przygotować ją na to poza ścianą.',
    'Wielu wspinaczy kończy pracę nad barkami na ćwiczeniach z gumą. To dobry początek, tylko guma nie daje takich obciążeń, jakie spotykasz na ścianie. W tym planie skupiamy się na ciężkiej pracy w różnych zakresach ruchu, a na koniec dołożysz trochę pracy nad wytrzymałością.',
    'Plan ułożyłem jako fizjoterapeuta i trener przygotowania motorycznego, w dużej mierze w oparciu o szkolenie Athletic Shoulder. Daj mu kilka tygodni regularnej pracy, bo barki potrzebują czasu i różnorodności. Po 4 do 6 tygodniach zmień bodziec: inne pozycje, inne tempo ruchu.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z planem mobility barków i kręgosłupa',
  para='Razem dają barkom i siłę, i zakres ruchu. Oba plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan treningu',
  r_lead='<b>Rozgrzewka.</b> Czujesz sztywność w pozycji nad głową albo w odcinku piersiowym? Zrób jeden obwód ćwiczeń mobility. Jeśli nie, wykonaj kilka serii wstępnych pierwszego ćwiczenia z mniejszym ciężarem.',
  dense=True,
  wiersze=[
    ('1A', 'Podciąganie, EMOM 10 min', 'co minutę jedna seria, reszta minuty to odpoczynek', '10 serii na 30% Twojego maksimum', 'Robisz maks. 10 podciągnięć? Wykonujesz serie po 3.'),
    ('2A', 'Wyciskanie hantli nad głowę', 'siedząc, ławka na bardzo dużym skosie', '3 × 8', 'Ostatnie powtórzenie ma być wyzwaniem.'),
    ('lub', 'Landmine press', 'wyciskanie końcem sztangi, prostsza opcja', '3 × 6 na stronę', 'Pełen zakres ruchu, z lekkim pochyleniem w przód.'),
    ('2B', 'Wiosłowanie hantlem w opadzie tułowia', '', '3 × 8', 'Ciężko, nawet kosztem idealnej techniki.'),
    ('grp', 'Obwód 3A–3D', '3 rundy, izometria 5 s na rękę', False),
    ('3A', 'Rotacja zewnętrzna przy ścianie', '', '5 s trzymania', 'Głowa, łopatki i pośladki przy ścianie, ręka uniesiona do 90°.'),
    ('3B', 'Rotacja wewnętrzna w leżeniu', '', '5 s trzymania', 'Ręka odwiedziona do 90°, trzymasz tuż nad ziemią.'),
    ('3C', 'Izometria w pozycji nad głową', '', '5 s trzymania', 'Opuszczasz prostą rękę i zatrzymujesz ją tuż nad ziemią.'),
    ('3D', 'Izometria w rozpiętkach', '', '5 s trzymania', 'Pozycja jak do rozpiętek, hantle tuż nad ziemią.'),
    ('4A', 'Wznosy bokiem hantlami', 'siedząc albo stojąc', '3 × 10–12, do odciny', 'Ciężar dobierz tak, żeby po 10–12 powtórzeniach odpaść.'),
    ('5A', 'Praca na tył barku, leżąc na boku', '', '1–1,5 min pracy', TYL_BARKU),
    ('5B', 'Aniołki w leżeniu na brzuchu', 'na środek pleców, np. z 1 kg', 'tak długo, jak dasz radę', 'Gdy brakuje sił, zostań w pozycji pośredniej, aż ręce opadną.'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    SUPERSERIA.format('2A, 2B'),
    'Wyciskasz hantle? Wiosłowanie zrób z nimi w superserii. Wybierasz landmine press? Najpierw 3 serie wyciskania, potem 3 serie wiosłowania, z przerwami po 2–3 minuty.',
    ZAPAS,
    'Między głównymi ćwiczeniami odpoczywaj 2–3 minuty. Przy prostszych, akcesoryjnych przerwa może być krótsza. W obwodzie 3A–3D bierz tylko 20–30 sekund na zmianę pozycji.',
    'W izometriach dobierz ciężar tak, żeby po 5 sekundach ręka realnie opadała. Ma ją zatrzymać zmęczenie, nie ból.',
    'Progresuj przede wszystkim ciężarem, z treningu na trening. Gdy przestaje rosnąć, zmień schemat powtórzeń.'],
  boli_h='Gdy bark boli',
  boli='Plan jest dla osób, które trenują bez aktualnego urazu. Jeśli ból pojawia się w trakcie ćwiczenia albo zostaje po treningu, zmniejsz ciężar lub odpuść to ćwiczenie. Gdy nie mija, skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- MOBILITY BARKÓW
dict(slug='mobility-barkow-dla-wspinaczy', img='mob-barki', nazwa='Plan mobility barków',
  yt='https://www.youtube.com/watch?v=3rDDveSjbQE', kicker=KICKER, tytul=('Plan mobility', 'barków'),
  pod='dla wspinaczy, którzy chcą swobodniej wchodzić<br>w wymagające pozycje na ścianie',
  dla_kogo=[
    'Bark we wspinaczce musi być silny, mieć pełny zakres ruchu i generować siłę w każdej pozycji, na różnych prędkościach. Mobility to jeden z elementów tej układanki. W mniejszym lub większym stopniu pojawia się w każdym moim planie pracy z barkiem.',
    'Plan jest dla wspinaczy, którym trudno wejść w wymagające pozycje na ścianie albo którzy czują dyskomfort, gdy ręka idzie wysoko nad głowę. Przyda się też, jeśli bark sprawiał Ci kłopoty w przeszłości.',
    'Plan ułożyłem w dużej mierze w oparciu o szkolenie z mobility Bartosza Kuca i szkolenie Athletic Shoulder. Daj mu kilka tygodni regularnej pracy, bo zakres ruchu potrzebuje czasu i powtarzalności. Możesz go robić jako rozgrzewkę przed treningiem siłowym albo jako jego uzupełnienie.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z treningiem siłowym pod barki',
  para='Mobility daje zakres ruchu, a trening siłowy siłę w tym zakresie. Oba plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan mobility',
  r_lead='<b>Obwód 7 ćwiczeń, 3 rundy.</b> Ćwiczenia robisz jedno po drugim z minimalnymi przerwami, a po całym obwodzie odpoczywasz 3–5 minut. Przyda Ci się mata, kijek, box lub ławka i lekki hantel (wystarczy litrowa butelka wody).',
  wiersze=[
    ('1', 'Scapula CARs', 'kółka łopatkami w podporze', '10 do przodu, 10 do tyłu', 'Jak najbardziej obszerny ruch'),
    ('2', 'Down Dog Shoulder Taps', 'w psie z głową w dół dotykasz ręką przeciwnej stopy', '20 (po 10 na stronę)', 'Tylna taśma nie jest tu priorytetem. Liczy się pełne zgięcie barku.'),
    ('3', 'Rozciąganie klatki piersiowej', 'w leżeniu na brzuchu, ręka i łokieć ustawione pod kątem 90°', '50 s + 10 s napięcia + 30 s, na stronę', 'Łopatka w dół, bark nie ucieka do przodu.'),
    ('4', 'Front Rack Stretch', 'z kijkiem, docelowo podchwytem na szerokość barków', '60 s spokojnego oddychania', 'Łopatka do ucha, brzuch trzymany, z każdym wydechem głowa niżej.'),
    ('5', 'Lift off w zgięciu barku', 'ręka na boxie albo ławce, w pozycji jak w ćwiczeniu 4', '10 × 2–3 s trzymania', 'Unosisz rękę minimalnie, w skrajnym zakresie ruchu.'),
    ('6', 'Sleeper Stretch', 'na rotację wewnętrzną barku', '50 s, 10 s w górę + 30 s, 10 s w dół + 30 s, na stronę', 'Szczegóły napinania na następnej stronie.'),
    ('7', 'Y-Raise', 'w leżeniu na brzuchu, ręce ułożone w literę Y', '10 × 3 s trzymania', 'Czoło na macie, kciuki w górę, ręce tuż nad ziemią.'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    'Robisz obwód: 7 ćwiczeń jedno po drugim, 3 pełne rundy, z minimalnymi przerwami. Po całym obwodzie odpoczywasz 3–5 minut.',
    'Rozciąganie z napięciem (klatka piersiowa, sleeper stretch): przez 50 s spokojnie oddychasz i pogłębiasz zakres. Potem przez 10 s napinasz mięśnie na około 50% siły, robisz wydech, pogłębiasz zakres i zostajesz w nowej pozycji 30 s.',
    'W sleeper stretch najpierw pchasz ręką do góry, jakbyś chciał zrobić rotację na zewnątrz, a drugą ręką dajesz opór na około 50%. Potem pchasz ręką w dół, w stronę ziemi. Tu możesz napinać na 100%.',
    'Przy rozciąganiu klatki ściągaj łopatkę w dół. Chcesz mocniejszego rozciągania? Górną nogę kieruj do tyłu, żeby dodać rotację tułowia.',
    'W front rack stretch bark się odzywa? Złap kijek wężej albo nachwytem.',
    'Sleeper stretch nie daje Ci postępu? Napisz do mnie na Instagramie, podpowiem ćwiczenie na zamianę.'],
  boli_h='Gdy bark boli',
  boli='Rozciąganie ma być wyzwaniem. Mocne uczucie rozciągania jest w porządku, ból w stawie już nie. Jeśli ból pojawia się w trakcie ćwiczenia albo zostaje po nim, zmniejsz zakres lub odpuść to ćwiczenie. Gdy nie mija, skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- MOBILITY BIODER
dict(slug='mobility-bioder-dla-wspinaczy', img='mob-biodra', nazwa='Plan mobility bioder',
  yt='https://www.youtube.com/watch?v=cZqwr_fYWCw', kicker=KICKER, tytul=('Plan mobility', 'bioder'),
  pod='dla wspinaczy, którzy chcą łatwiej<br>wrzucać nogę na wysoki stopień',
  dla_kogo=[
    'Plan jest dla wspinaczy, którzy chcą łatwiej wrzucać nogę na wysoki stopień albo trzymać biodro bliżej ściany i czuć się przy tym swobodnie. Pracujesz w nim nad rotacją i odwiedzeniem w biodrze, w skrajnych zakresach ruchu.',
    'Ułożyłem go w dużej mierze na podstawie szkolenia z mobility Bartosza Kuca, w mojej opinii najbardziej kompetentnej osoby w Polsce w tym temacie. Trzy pierwsze ćwiczenia to rozgrzewka. Na dwóch ostatnich skupiasz całą uwagę i pracujesz naprawdę intensywnie.',
    'Mobility traktuj jak trening siłowy: te same ćwiczenia, robione regularnie i z progresją, przez co najmniej 4–6 tygodni. Trzy pierwsze ćwiczenia sprawdzą się też jako rozgrzewka przed treningiem siłowym albo w przerwach podczas treningu palców.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z treningiem siłowym i treningiem palców',
  para='Rozgrzewkę z tego planu wrzucisz przed siłownię albo w przerwy między seriami na chwytotablicy. Oba plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan mobility bioder', dense=True,
  r_lead='<b>Obwód 5 ćwiczeń, 3 rundy.</b> Ćwiczenia robisz jedno po drugim z minimalnymi przerwami (do około minuty), a po całym obwodzie odpoczywasz 3–5 minut. Ćwiczenia 1–3 to rozgrzewka, 4 i 5 to ćwiczenia główne. Przyda Ci się mata i kostka do jogi.',
  wiersze=[
    ('grp', 'Rozgrzewka', 'ćwiczenia 1–3', False),
    ('1A', '90/90 lift off, rotacja wewnętrzna', 'unosisz piętę tylnej nogi minimalnie nad ziemię i trzymasz 2–3 s w skrajnej pozycji', '5 na stronę', 'Siadaj pośladkiem w stronę ziemi. Nie machaj piętą w górę i w dół.'),
    ('1B', '90/90 lift off, rotacja zewnętrzna', 'unosisz stopę nogi z przodu minimalnie nad ziemię', '5 na stronę', 'Wychyl tułów lekko w bok i poszukaj pozycji, w której ruch jest możliwy.'),
    ('2', 'Hip CARs', 'w leżeniu na boku, kółka biodrem w pełnym zakresie ruchu, maksymalnie wolno', '3 na stronę', 'Pracuje biodro. Kręgosłup rusza się jak najmniej.'),
    ('3', 'Pancake lift off', 'siad tak szeroki, jak potrafisz; przenosisz nogę nad kostką do jogi w skrajne odwiedzenie', '20 powtórzeń', 'Skurcz wysoko z przodu uda, w zginaczach biodra, jest normalny.'),
    ('grp', 'Ćwiczenia główne', '4–5, pracujesz intensywnie', True),
    ('4', 'Frog stretch', 'pozycja żaby; przez 50 s spokojnie oddychasz i pogłębiasz zakres', '50 s + 10 s napięcia + 30 s', 'Przez 10 s napierasz kolanami w ziemię, napinając przywodziciele na około 50%.', 'main'),
    ('5', 'Pancake stretch', 'siad szeroki ze skłonem; przez 50 s spokojnie oddychasz i pogłębiasz zakres', '50 s + 10 s napięcia + 30 s', 'Przez 10 s napinasz mięsień czworogłowy na około 50%, jakbyś chciał wyprostować kolano.', 'main'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    'Trzy pierwsze ćwiczenia traktuj jako rozgrzewkę. Przygotowują biodra do dwóch ćwiczeń głównych, na których skupiasz całą uwagę.',
    'W mobility dużo zależy od ustawienia. W 90/90 siadaj pośladkiem w stronę ziemi: wejdziesz w większą rotację i uniesienie pięty zrobi się naprawdę trudne. Skurcz z boku biodra jest wtedy normalny.',
    'Hip CARs rób maksymalnie wolno i z pełną intencją w każdej pozycji stawu. Jeśli kręgosłup trochę się poruszy, nic złego, ale ruch ma iść z biodra.',
    'W frog stretch i pancake stretch łączysz rozciąganie ze skurczem mięśni, żeby wejść w większy zakres. Napinasz na około 50% siły, bez siłowania się na maksa. Potem wdech, a z wydechem pogłębiasz pozycję.',
    'Rozciąganie ma być wyzwaniem. Wejdź w zakres, w którym czujesz lekki ból od rozciągania, i jeszcze trochę dalej. Za łatwe rozciąganie niewiele Ci da.',
    'Mobility traktuj jak trening siłowy. Rób te same ćwiczenia regularnie, przez co najmniej 4–6 tygodni, i stopniowo je utrudniaj.'],
  boli_h='Gdy biodro boli',
  boli='Ból od intensywnego rozciągania jest w porządku. Ból w stawie albo w innym miejscu, który Cię niepokoi, już nie. Wtedy przerwij ćwiczenie i skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- MOBILITY KRĘGOSŁUPA
dict(slug='mobility-kregoslupa-dla-wspinaczy', img='mob-kregoslup', nazwa='Plan mobility kręgosłupa',
  yt='https://www.youtube.com/watch?v=rs7LYhsBDEo', kicker=KICKER, tytul=('Plan mobility', 'kręgosłupa'), big='1.2em',
  pod='dla wspinaczy, którzy czują sztywność<br>w odcinku piersiowym i w szyi',
  dla_kogo=[
    'U wielu wspinaczy odcinek piersiowy i szyja to miejsca, które są najbardziej ograniczone i pospinane. Do tego dochodzą godziny przy biurku, które tylko to pogłębiają.',
    'Plan jest dla wspinaczy z zamkniętą klatką piersiową, ze sztywnością w górnej części kręgosłupa albo w szyi, a także dla osób, które dużo siedzą i czują, że te okolice zaczynają się odzywać.',
    'Ruchomość barków i odcinka piersiowego są ze sobą mocno połączone. Często, żeby poprawić ruch w barkach, trzeba popracować też nad odcinkiem piersiowym. Daj planowi kilka tygodni regularnej pracy, bo ruchomość potrzebuje czasu i powtarzalności. Możesz go też robić jako rozgrzewkę przed treningiem siłowym, zwłaszcza gdy ruchy nad głową są dla Ciebie trudne.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z planem mobility barków',
  para='Kręgosłup i barki pracują razem, więc te dwa plany dobrze się uzupełniają. Oba znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan mobility',
  r_lead='<b>Obwód 6 ćwiczeń, 3 rundy.</b> Ćwiczenia robisz jedno po drugim z minimalnymi przerwami, a po całym obwodzie odpoczywasz 3–5 minut. Przyda Ci się mata, lekka guma, piłka albo duża poduszka i krzesło lub ławka.',
  wiersze=[
    ('1', 'Cat Camel z gumą', 'w klęku podpartym, lekka guma na wysokości łopatek', '60 s pracy', 'Wypychasz gumę jak najwyżej, głowa porusza się razem z kręgosłupem.'),
    ('2', 'Rotacje odcinka piersiowego w podporze', 'w klęku podpartym, dłoń na karku, kolana nieco szerzej', '10 na stronę', 'Wzrok jak najwyżej w sufit, drugim barkiem odpychasz się od ziemi.'),
    ('3', 'Rotacje odcinka piersiowego w głębokim przysiadzie', '', '20 (po 10 na stronę)', 'Patrzysz za ręką i prowadzisz ją jak najwyżej w stronę sufitu.'),
    ('4', 'Rotacje odcinka piersiowego w klęku przy ścianie', 'dłonie na karku, z dodanym skłonem w bok', '10 powolnych na stronę', 'Mostek w górę, jakbyś pokazywał medal na klatce piersiowej.'),
    ('5', 'CARs kręgosłupa z piłką', 'obejmujesz piłkę albo dużą poduszkę całymi rękami', '5 na stronę, na zmianę', 'Pełny okrąg: zgięcie, skłon w bok, wyprost, skłon w drugą stronę.'),
    ('6', 'CARs odcinka szyjnego', 'siad okrakiem na krześle lub ławce, dłonie trzymają siedzisko od dołu', '5 na stronę, na zmianę', 'Barki w dół, brodą rysujesz jak największy okrąg.'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    'Robisz obwód: 6 ćwiczeń jedno po drugim, 3 pełne rundy, z minimalnymi przerwami. Po całym obwodzie odpoczywasz 3–5 minut.',
    'W cat camel guma ma być lekka. Pokazuje tylko kierunek, w który pchasz. Nie licz powtórzeń, tylko przez minutę rób ruch jak najbardziej obszerny.',
    'Głowa pracuje razem z kręgosłupem. Gdy odcinek piersiowy idzie w górę, głowa idzie w dół. Gdy ściągasz łopatki i odcinek piersiowy idzie w dół, głowa idzie w górę.',
    'W rotacjach w podporze ustaw kolana nieco szerzej. Miednica jest wtedy stabilniejsza, a ruch dzieje się w odcinku piersiowym, nie w lędźwiowym.',
    'Przy ścianie nie dajesz rady zrobić pełnego ruchu? Odsuń się od niej lekko albo ustaw nogi na odwrót.',
    'Obroty kręgosłupa i szyi rób bardzo powoli i na zmianę stronami, żeby nie zakręciło Ci się w głowie.'],
  boli_h='Gdy coś boli',
  boli='Ćwiczenia mają rozruszać, nie boleć. Jeśli ból pojawia się w trakcie ruchu albo zostaje po ćwiczeniach, zmniejsz zakres lub odpuść to ćwiczenie. Gdy ból nie mija albo czujesz zawroty głowy, drętwienie lub mrowienie rąk, skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- SIŁOWNIA
dict(slug='trening-silowy-dla-wspinaczy-silownia', img='silownia', nazwa='Trening siłowy na siłowni',
  yt='https://www.youtube.com/watch?v=4g0_9XxyEW0', kicker=KICKER, tytul=('Trening siłowy', 'na siłowni'),
  pod='dla wspinaczy na każdym poziomie, którzy chcą<br>zadbać o fundamenty siły',
  dla_kogo=[
    'To trening ogólnorozwojowy dla wspinaczy na każdym poziomie. Często widzę, że i początkujący, i zaawansowani mają braki w podstawowej motoryce. Ten plan pomoże Ci ułożyć trening w logicznej kolejności, zamiast robić losowe ćwiczenia.',
    'Ćwiczenia są proste, ale robione konsekwentnie i wystarczająco ciężko dają mierzalny postęp. Silniejsze i sprawniejsze ciało będzie tolerować więcej treningu wspinaczkowego, więc będziesz mógł wspinać się częściej i lepiej czuć się na co dzień.',
    'Plan ułożyłem dla osób, dla których siłownia jest uzupełnieniem wspinania, a nie priorytetem. Dlatego wybrałem ćwiczenia, które nie zmęczą Cię za bardzo przed kolejnymi treningami na ścianie. Rób go w osobny dzień, co najmniej raz w tygodniu.'],
  film_h=FILM_KAZDE, para_h='Dobrze łączy się z planami mobility',
  para='Jeden obwód mobility barków, kręgosłupa albo bioder to dobra rozgrzewka przed tym treningiem. Plany znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan treningu',
  r_lead='<b>Rozgrzewka.</b> Jeśli ruchomość jest dla Ciebie problemem, zrób jeden obwód mobility na górę albo dół ciała. Jeśli nie, pomiń go i rozgrzej się seriami wstępnymi z mniejszym ciężarem.',
  dense=True,
  wiersze=[
    ('1A', 'Podciąganie, EMOM 10 min', 'Łatwiej: negatywy na drążku 3 × 3, zejście min. 4 s, 3 min przerwy. Gdy to łatwe, dołóż ciężar, np. 5 kg na pasie', '10 serii na 30% Twojego maksimum', 'Robisz maks. 10 podciągnięć? Wykonujesz serie po 3.'),
    ('2A', 'Martwy ciąg rumuński ze sztangą', 'kończysz ruch w połowie łydki, bez odkładania sztangi. Łatwiej: z kettlami', '3 × 8', 'Ostatnie powtórzenie ma być wyzwaniem.'),
    ('3A', 'Przysiad ze sztangą na plecach', 'Łatwiej: goblet squat, czyli przysiad z kettlem trzymanym z przodu, 3 × 8', '3 × 6', 'Mniej powtórzeń, więc wchodzisz na większy ciężar.'),
    ('4A', 'Wyciskanie hantli nad głowę', 'siedząc, ławka na bardzo dużym skosie. Lub: landmine press, czyli wyciskanie końcem sztangi, 3 × 6 na stronę', '3 × 8', 'W landmine press pełen zakres ruchu, z lekkim pochyleniem w przód.'),
    ('grp', 'Superseria 5A–5B', '3 serie, izometria 5 s na rękę', False),
    ('5A', 'Rotacja zewnętrzna przy ścianie', '', '5 s trzymania', 'Głowa, łopatki i pośladki przy ścianie, ręka uniesiona do 90°.'),
    ('5B', 'Rotacja wewnętrzna w leżeniu', '', '5 s trzymania', 'Ręka odwiedziona do 90°, trzymasz tuż nad ziemią.'),
    ('grp', 'Obwód 6A–6C', 'na koniec', False),
    ('6A', 'Deska bokiem', 'Trudniej: z unoszeniem górnej nogi, 10 ruchów', '30 s na stronę', 'Całe ciało w jednej linii.'),
    ('6B', 'Copenhagen plank', 'kolano na boxie. Trudniej: stopa na boxie, noga prosta', '10 s na stronę', 'Na przywodziciele, o których większość wspinaczy zapomina.'),
    ('6C', 'Unoszenie kolan do brzucha w zwisie', 'Trudniej: proste nogi do drążka', '10', '10 uniesień kolan to dobry moment, żeby próbować z prostymi nogami.'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    SUPERSERIA.format('5A, 5B'),
    'Martwy ciąg i przysiad ze sztangą rób osobno, z 3 minutami przerwy między seriami. Wersje z kettlami (martwy ciąg i goblet squat) możesz robić w superserii, bo mniej męczą.',
    ZAPAS,
    'Po ciężkich ćwiczeniach odpoczywaj 2–3 minuty. W superserii rotacji bierz 30 sekund między ćwiczeniami, a w obwodzie 6A–6C tylko tyle, ile trzeba na zmianę pozycji. Po każdej serii superserii i obwodu odpocznij 3 minuty.',
    'Progresuj przede wszystkim ciężarem, z treningu na trening. Gdy przestaje rosnąć, zmień schemat powtórzeń. Proste ćwiczenia robione konsekwentnie dadzą Ci więcej niż ciągłe zmienianie planu.',
    OSOBNY_DZIEN],
  boli_h='Gdy coś boli',
  boli='Plan jest dla osób, które trenują bez aktualnego urazu. Jeśli ból pojawia się w trakcie ćwiczenia albo zostaje po treningu, zmniejsz ciężar, wybierz łatwiejszą wersję lub odpuść to ćwiczenie. Gdy ból nie mija, skonsultuj się z fizjoterapeutą.'),

# ---------------------------------------------------------------- W DOMU
dict(slug='trening-silowy-w-domu-dla-wspinaczy', img='dom', nazwa='Trening siłowy w domu',
  yt='https://www.youtube.com/watch?v=i5TpN9pm13s', kicker=KICKER, tytul=('Trening siłowy', 'w domu'),
  pod='dla wspinaczy, którzy chcą zacząć trening siłowy,<br>a nie mają dostępu do siłowni',
  dla_kogo=[
    'Ten plan to dobry punkt startowy dla osób, które dopiero zaczynają trening siłowy, mają niewiele czasu i nie mają dostępu do siłowni. Całość zrobisz w domu w 30 do 40 minut.',
    'Pracujesz głównie masą własnego ciała: pompki i ćwiczenia na barki, mocna praca nóg i pośladków, wytrzymałość barków i zestaw na tułów. Potrzebujesz kanapy lub krzesła, ściany i butelki wody jako lekkiego obciążenia.',
    'Po 6 do 8 tygodniach ćwiczenia zaczną być dla Ciebie za proste. Można je jeszcze utrudniać, ale najprościej wtedy dołożyć ciężar zewnętrzny i przejść na plan treningu siłowego na siłowni.'],
  film_h=FILM_KAZDE, para_h='Następny krok: trening siłowy na siłowni',
  para='Gdy trening w domu stanie się za prosty. Możesz też dorzucić plany mobility. Wszystkie znajdziesz za darmo na moim kanale YouTube.',
  r_h='Plan treningu',
  r_lead='<b>Obwód, 2–3 rundy.</b> Zacznij od 2 rund, z czasem przejdź na 3. Między ćwiczeniami odpoczywaj 1–2 minuty, dłuższą przerwę zrób po całym obwodzie.',
  dense=True,
  wiersze=[
    ('1A', 'Pompki z izometrią na dole', 'Łatwiej: pompki na kolanach albo na podwyższeniu (stół, potem krzesła)', '10 pompek + trzymanie na dole do upadku', 'Po 10. powtórzeniu zostajesz na dole tak długo, jak dasz radę.'),
    ('2A', 'Pike hold', 'nogi na kanapie, pozycja jak do stania na rękach. Trudniej: pompki w tej pozycji', '10 s (albo 10 pompek)', 'Progresujesz, ustawiając nogi coraz wyżej.'),
    ('3A', 'Przysiad bułgarski', 'tylna noga na kanapie lub krześle, niezbyt wysoko; obciążenie np. 5-litrowy baniak wody', '10 na nogę, z czasem do 20', 'Schodzisz jak najniżej, kolano w linii ze stopą.'),
    ('4A', 'Unoszenie bioder z nogami na podwyższeniu', 'Trudniej: z jedną nogą na podwyższeniu', '20 (jednonóż: 10 na stronę)', 'Pośladki i tylna taśma.'),
    ('5A', 'Krzesełko przy ścianie', 'Trudniej: na jednej nodze', '30 s (jednonóż: 15–20 s)', '15–20 s na jednej nodze to naprawdę dobry wynik.'),
    ('6A', 'Horse stance', '', '30 s', 'Pchasz kolana na zewnątrz, pośladki pracują na maksa.'),
    ('7A', 'Praca na tył barku, leżąc na boku', 'np. z litrową butelką wody', '1–1,5 min pracy', TYL_BARKU),
    ('7B', 'Aniołki w leżeniu na brzuchu', 'na środek pleców, np. z 1 kg', 'tak długo, jak dasz radę', 'Gdy brakuje sił, zostań w pozycji pośredniej, aż ręce opadną.'),
    ('8A', 'Deska bokiem', 'Trudniej: z unoszeniem górnej nogi, 10 ruchów', '30 s na stronę', 'Całe ciało w jednej linii.'),
    ('8B', 'Copenhagen plank', 'kolano na krześle. Trudniej: stopa na krześle, noga prosta', '10 s na stronę', 'Na przywodziciele, o których większość wspinaczy zapomina.'),
    ('8C', 'Pike over lift', 'przenosisz nogi nad przeszkodą, np. butelką wody', 'do upadku', 'Robisz, aż nogi odmówią posłuszeństwa.'),
  ],
  z_h='Jak wykonywać plan',
  zasady=[
    SUPERSERIA.format('7A, 7B'),
    'Przy ćwiczeniach z wersją łatwiejszą lub trudniejszą wybierz tę, która pasuje do Twojego poziomu. Możesz zacząć od prostszej, a po kilku tygodniach przejść na trudniejszą.',
    'Ćwiczenia wytrzymałościowe na barki (7A, 7B) progresuj czasem pracy, nie ciężarem.',
    OSOBNY_DZIEN,
    'To punkt startowy, a nie plan na lata. Ćwiczenia z masą ciała mają swoje limity i po kilku tygodniach je poczujesz. Wtedy najprościej dołożyć ciężar i przejść na trening na siłowni.'],
  boli_h='Gdy coś boli',
  boli='Plan jest dla osób, które trenują bez aktualnego urazu. Jeśli ból pojawia się w trakcie ćwiczenia albo zostaje po treningu, wybierz łatwiejszą wersję lub odpuść to ćwiczenie. Gdy ból nie mija, skonsultuj się z fizjoterapeutą.'),
]
