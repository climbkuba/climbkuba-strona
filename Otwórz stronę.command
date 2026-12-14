#!/bin/zsh
# Kliknij dwa razy: uruchamia podgląd strony i otwiera go w przeglądarce.
# Okno Terminala zostaw otwarte, dopóki oglądasz stronę. Zamknięcie okna wyłącza podgląd.

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "$(dirname "$0")" || exit 1

URL="http://localhost:4321/"

# Podgląd już działa (np. uruchomiony przez Claude): tylko otwórz przeglądarkę.
if curl -s -o /dev/null --max-time 2 "$URL"; then
  open "$URL"
  echo "Podgląd już działał. Otworzyłem stronę: $URL"
  exit 0
fi

if ! command -v npm >/dev/null; then
  echo "Nie znalazłem Node.js. Napisz o tym do Claude."
  read -k 1 "?Naciśnij dowolny klawisz, żeby zamknąć."
  exit 1
fi

[ -d node_modules ] || npm install

echo "Uruchamiam podgląd strony. Za chwilę otworzy się przeglądarka."
echo "Żeby wyłączyć podgląd, zamknij to okno."

# Otwórz przeglądarkę, gdy serwer zacznie odpowiadać.
(
  for i in {1..60}; do
    if curl -s -o /dev/null --max-time 1 "$URL"; then open "$URL"; break; fi
    sleep 0.5
  done
) &

echo "Na telefonie (to samo Wi-Fi) otwórz adres z linijki Network poniżej."
npx astro dev --port 4321 --host
