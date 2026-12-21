# Instrukcje dla agentów AI

- Strona to jeden statyczny plik `strona/index.html` składany przez `live.cjs` z `szablon.html`. Nie edytuj `strona/index.html` ręcznie - zmiany rób w `szablon.html` albo `live.cjs` i przebuduj (`npm run build`).
- Dane wejściowe (`eipa/`, `food.json`, `roads.json`, `geonames/`) nie są w repo. Pobiera je `pobierz.cjs`; EIPA wymaga zmiennej `EIPA_KEY`. Klucza nigdy nie wpisuj do kodu, commitów, logów ani zgłoszeń.
- Poprawki z terenu idą wyłącznie do `poprawki.json` (pole `zgloszenie` = numer issue). Nie poprawiaj danych przez edycję `places.json`, bo nadpisze je następne odświeżenie.
- Teksty dla użytkownika po polsku, krótki myślnik "-" zamiast długiego. Wygląd wg brandbooka AmperePoint (białe tło, #FF4F1F, Inter + IBM Plex Mono, bez cieni, emoji i pastelowych ramek).
- Po zmianie: `npm run build` i `npm test`.
