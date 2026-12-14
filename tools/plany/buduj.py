# Generuje rozpiski HTML (A4, 5 stron) według wzoru „Trening siły palców” (zaakceptowany przez Kubę 30.11.2026).
# Teksty są słowo w słowo z oryginałów w „Materiały edukacyjne”. Użycie: python3 tools/plany/buduj.py
# Potem druk: python3 tools/plany/drukuj.py <slug>
import pathlib, re
from dane import PLANY

# twarde spacje po krótkich słowach i liczbach (ta sama reguła co na stronie: src/lib/nb.ts)
ONE = r'[aiouwzAIOUWZ]'
TWO = r'[Dd]o|[Nn]a|[Oo]d|[Pp]o|[Zz]e|[Ww]e|[Zz]a|[Żż]e|[Bb]y|[Kk]u|\d+(?:[,.–-]\d+)*'
RE = re.compile(r'(^|[\s>(„"/])(' + ONE + '|' + TWO + r')[ \t\n]+(?!(?:' + TWO + r')[\s ])(?=[^\s<])')
def nb(t):
    for _ in range(2): t = RE.sub(lambda m: m.group(1) + m.group(2) + '\u00a0', t)
    return t
def nb_html(h):
    parts = re.split(r'(<style[\s\S]*?</style>|<!--[\s\S]*?-->|<[^>]+>)', h)
    return ''.join(x if i % 2 else nb(x) for i, x in enumerate(parts))

here = pathlib.Path(__file__).resolve().parent

def tabela(rows, dense):
    out = [f'<table class="plan{" plan--dense" if dense else ""}">',
           '<thead><tr><th>Nr</th><th>Ćwiczenie</th><th>Objętość</th><th>Na co uważać</th></tr></thead>', '<tbody>']
    for r in rows:
        if r[0] == 'grp':
            _, b, rest, main = r
            out.append(f'<tr class="grp{" grp--main" if main else ""}"><td colspan="4"><b>{b}</b> {rest}</td></tr>')
        elif r[0] == 'lub':
            _, name, small, vol, note = r
            out.append(f'<tr class="alt"><td><span class="or">lub</span></td><td><b>{name}</b>{f"<small>{small}</small>" if small else ""}</td><td>{vol}</td><td>{note}</td></tr>')
        else:
            nr, name, small, vol, note, *cls = r
            c = f' class="{cls[0]}"' if cls else ''
            out.append(f'<tr{c}><td><i>{nr}</i></td><td><b>{name}</b>{f"<small>{small}</small>" if small else ""}</td><td>{vol}</td><td>{note}</td></tr>')
    out += ['</tbody>', '</table>']
    return '\n      '.join(out)

def strona(p):
    s = p['slug']; n = '05'
    zasady = '\n    '.join(f'<li>{x}</li>' for x in p['zasady'])
    prose = '\n      '.join(([f'<p class="lead">{p["dla_kogo"][0]}</p>'] + [f'<p>{x}</p>' for x in p['dla_kogo'][1:]]))
    return f'''<!doctype html>
<!-- Rozpiska „{p['nazwa']}” (A4, 5 stron). Wygenerowana przez buduj.py z dane.py; tekst bez zmian z oryginału w „Materiały edukacyjne”. -->
<html lang="pl">
<head>
<meta charset="utf-8">
<title>{p['nazwa']} | ClimbKuba</title>
<link rel="stylesheet" href="plany.css">
</head>
<body>

<!-- 1. OKŁADKA -->
<section class="page cover" style="--photo:url(assets/{p['img']}-okladka.jpg)">
  <header class="bar"><span class="logo">CLIMB<b>KUBA</b></span><span>@climbkuba</span></header>
  <div class="cover__body">
    <p class="cover__kicker">{p['kicker']}</p>
    <h1 class="cover__title"{f' style="--big:{p["big"]}"' if p.get('big') else ''}>{p['tytul'][0]}<br><b>{p['tytul'][1]}</b></h1>
    <p class="cover__sub">{p['pod']}</p>
  </div>
  <footer class="cover__by">Jakub Urbańczyk<br>fizjoterapeuta i trener przygotowania motorycznego</footer>
</section>

<!-- 2. DLA KOGO -->
<section class="page paper">
  <header class="bar"><span>@climbkuba</span><span class="num">02 / {n}</span></header>
  <h2 class="h">Dla kogo jest ten plan</h2>
  <div class="cols">
    <div class="prose">
      {prose}
    </div>
    <aside class="side">
      <a class="film" href="{p['yt']}">
        <img src="assets/{p['img']}-qr.png" alt="Kod QR do filmu na YouTube">
        <span class="side__h">{p['film_h']}</span>
        <span>Zeskanuj kod albo <u>otwórz film na YouTube</u>.</span>
      </a>
      <div class="pair">
        <p class="side__h">{p['para_h']}</p>
        <p>{p['para']}</p>
      </div>
    </aside>
  </div>
</section>

<!-- 3. ROZPISKA -->
<section class="page paper{' page--dense' if p.get('dense') else ''}">
  <header class="bar"><span>@climbkuba</span><span class="num">03 / {n}</span></header>
  <h2 class="h">{p['r_h']}</h2>
  <p class="lead measure">{p['r_lead']}</p>

  {tabela(p['wiersze'], p.get('dense'))}
{p.get('po_tabeli', '')}
</section>

<!-- 4. ZASADY -->
<section class="page paper">
  <header class="bar"><span>@climbkuba</span><span class="num">04 / {n}</span></header>
  <h2 class="h">{p['z_h']}</h2>
  <ol class="rules">
    {zasady}
  </ol>
  <div class="warn">
    <h3 class="warn__h">{p['boli_h']}</h3>
    <p>{p['boli']}</p>
  </div>
  <p class="note">Rozpiska ma charakter edukacyjny i nie zastępuje indywidualnej konsultacji.</p>
</section>

<!-- 5. WSPÓŁPRACA -->
<section class="page dark" style="--photo:url(assets/{p['img']}-koniec.jpg)">
  <header class="bar"><span>@climbkuba</span><span class="num">05 / {n}</span></header>
  <div class="end">
    <h2 class="end__title">Potrzebujesz planu ułożonego <span class="mark">pod siebie?</span></h2>
    <p class="end__text">Ta rozpiska nie zna Twojej historii, słabszych ogniw ani kalendarza wyjazdów. W prowadzeniu treningowym układam plan pod Ciebie i zmieniam go razem z Tobą, kiedy coś zaczyna się odzywać.</p>
    <ul class="end__where"><li>Stacjonarnie w Katowicach</li><li>Online, gdziekolwiek jesteś</li></ul>
    <a class="end__btn" href="https://climbkuba.pl/">Rozpocznij współpracę</a>
    <p class="end__links">climbkuba.pl<span></span>Instagram @climbkuba</p>
  </div>
  <footer class="end__foot"><span class="logo logo--big">CLIMB<b>KUBA</b></span><span>Jakub Urbańczyk<br>fizjoterapeuta i trener przygotowania motorycznego</span></footer>
</section>

</body>
</html>
'''

for p in PLANY:
    (here / f"{p['slug']}.html").write_text(nb_html(strona(p)), encoding='utf-8')
    print(p['slug'])
