# Ładuj i jedz

Darmowy planer trasy elektrykiem: pokazuje szybkie ładowarki (CCS, od 50 kW) przy McDonald's, KFC i Burger King na trasie, tak żeby ładowanie wypadło w czasie obiadu.

**Planer:** https://planer.amperepoint.com

Zrobione przez [AmperePoint](https://www.amperepoint.pl) po jednej trasie, na której szukanie ładowarki przy jedzeniu zajęło więcej czasu niż samo jedzenie.

## Zgłoś uwagę

Dane z rejestrów nie zawsze zgadzają się z tym, co widać na miejscu. Jeśli byłeś na postoju i coś się nie zgadza, daj znać - poprawka trafi do planera przy najbliższej aktualizacji.

- [Coś się nie zgadza na miejscu](../../issues/new?template=blad-miejsca.yml) - ładowarka nie działa, restauracja zamknięta, ładowarka jest dalej niż pokazuje planer
- [Brakuje miejsca](../../issues/new?template=brak-miejsca.yml) - znasz ładowarkę przy restauracji, której nie ma w planerze
- [Pomysł](../../issues/new?template=pomysl.yml) - nowa sieć restauracji, MOP-y, inny kraj, cokolwiek

Do zgłoszenia potrzebne jest konto GitHub. Bez konta: hello@amperepoint.com.

## Skąd są dane

- **Ładowarki:** oficjalny eksport [EIPA](https://eipa.udt.gov.pl) (Urząd Dozoru Technicznego). Bierzemy złącze CCS od 50 kW, stacje czynne. Nie pokazujemy statusu "dostępna teraz", bo część operatorów go nie aktualizuje.
- **Restauracje i drogi:** [OpenStreetMap](https://www.openstreetmap.org). Restauracja liczy się, jeśli ładowarka jest do 400 m od niej.
- **Miejscowości:** [GeoNames](https://www.geonames.org).
- **Trasa:** [OSRM](https://project-osrm.org), liczona w przeglądarce.
- **Poprawki z terenu:** [`poprawki.json`](poprawki.json) - wykluczenia zgłoszone przez kierowców. Ten plik nie jest nadpisywany przy odświeżaniu danych.

Dane ładowarek odświeżamy co tydzień, restauracje i drogi co miesiąc.

## Jak to zbudować

Potrzebny Node.js 20+ (bez zależności npm).

```sh
EIPA_KEY=twoj_klucz node pobierz.cjs   # EIPA + OSM + GeoNames; klucz EIPA dostaniesz na eipa.udt.gov.pl
npm run build                          # wynik: strona/index.html
npm test                               # test wyszukiwania miejscowości (Chrome headless)
```

| Plik | Co robi |
| --- | --- |
| `pobierz.cjs` | pobiera dane wejściowe (nie są w repo) |
| `eipa.cjs` | filtruje ładowarki z EIPA, skraca nazwy operatorów (`operatorzy.json`) |
| `poprawki.cjs` | stosuje wykluczenia z `poprawki.json` |
| `miejsca.cjs` | łączy restauracje z ładowarkami w promieniu 400 m -> `places.json` |
| `calc.cjs`, `lista.cjs` | statystyki i lista miejsc przy drogach do tekstu SEO |
| `drogi.cjs` | uproszczona sieć autostrad do mapy -> `drogi.json` |
| `miejsc.cjs` | lista miejscowości -> `strona/miejscowosci.js` |
| `live.cjs` | składa stronę z `szablon.html` -> `strona/index.html` |
| `og.cjs` | grafika do udostępniania `strona/planer-og.png` |

## Chcesz pomóc w kodzie?

Zobacz [CONTRIBUTING.md](CONTRIBUTING.md) i zgłoszenia z etykietą `good first issue`.

## Licencja

Kod: [MIT](LICENSE). Dane i znaki towarowe: [DANE.md](DANE.md). Planer nie jest powiązany z McDonald's, KFC ani Burger King.

---

## English

**Ładuj i jedz** ("charge and eat") is a free EV route planner for Poland that shows fast chargers (CCS, 50 kW+) next to McDonald's, KFC and Burger King along your route. Live at https://planer.amperepoint.com.

Found something wrong on site? [Open an issue](../../issues/new/choose) - English is fine. Data: EIPA register (UDT), OpenStreetMap, GeoNames. Code is MIT; data and trademarks are covered in [DANE.md](DANE.md).
