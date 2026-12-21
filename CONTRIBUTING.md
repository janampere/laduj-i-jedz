# Jak pomóc

## Zgłoszenia z trasy

Najcenniejsze są informacje z miejsca: ładowarka nie działa od miesięcy, restauracja zamknięta, wjazd tylko z jednej strony drogi. Użyj [formularza](../../issues/new/choose). Zdjęcie bardzo pomaga.

Co się dzieje dalej:
1. Sprawdzamy zgłoszenie (zwykle w ciągu tygodnia).
2. Poprawka trafia do `poprawki.json` z numerem zgłoszenia.
3. Przy najbliższej aktualizacji danych pojawia się w planerze, a zgłoszenie zamykamy.

Jeśli błąd jest w OpenStreetMap (np. zła lokalizacja restauracji), najlepiej poprawić go od razu na [openstreetmap.org](https://www.openstreetmap.org) - wtedy naprawia się też dla wszystkich innych map.

## Kod

1. Fork, gałąź, zmiana, pull request.
2. `npm run build` musi przejść, `npm test` też.
3. Bez nowych zależności npm, jeśli da się bez nich.
4. Nie commituj danych wejściowych ani klucza EIPA (są w `.gitignore`).
5. Strona ma zostać lekka: jeden plik HTML, bez frameworków, działa na telefonie.

Wygląd trzyma się brandbooka AmperePoint: białe tło, pomarańcz #FF4F1F, Inter + IBM Plex Mono, bez cieni i zaokrąglonych "kart".

## Pomysły na start

- MOP-y z toaletą jako trzecia opcja obok restauracji
- kolejne sieci (Max, Starbucks, North Fish, Żabka Café)
- wersja czeska i niemiecka (dane z OSM + krajowe rejestry ładowarek)
- filtr operatorów, z którymi kierowca ma umowę
