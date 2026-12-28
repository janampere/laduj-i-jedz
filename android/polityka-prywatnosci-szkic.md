# Polityka prywatności planera "Ładuj i jedz"

**SZKIC DO WERYFIKACJI PRAWNEJ - nie publikować w tej formie.** Opisuje to, co robi kod planera (stan z gałęzi `feat/pwa-play`). Miejsca w nawiasach kwadratowych do uzupełnienia.

Dotyczy strony https://planer.amperepoint.com oraz aplikacji Android "Ładuj i jedz", która wyświetla tę stronę.

## Administrator

Administratorem danych jest [PODMIOT], [ADRES]. Kontakt: [E-MAIL W SPRAWACH DANYCH].

## W skrócie

Nie ma kont, rejestracji ani logowania. Planer nie używa cookies i nie pobiera lokalizacji z urządzenia.

## Jakie dane i dokąd trafiają

| Kiedy | Co | Do kogo |
| --- | --- | --- |
| Liczenie trasy | współrzędne startu, celu i punktów trasy, adres IP | serwery tras OSRM: router.project-osrm.org, a zapasowo routing.openstreetmap.de (FOSSGIS) |
| Wpisanie miejsca spoza wbudowanej listy miejscowości (np. adresu z ulicą) | wpisany tekst, adres IP | Nominatim (nominatim.openstreetmap.org, OpenStreetMap Foundation), a zapasowo Photon (photon.komoot.io, komoot) |
| Otwarcie strony | adres odwiedzonej strony, w tym wpisany start i cel (parametry `z` i `do`), strona odsyłająca, typ urządzenia, system, przeglądarka, przybliżone położenie z adresu IP (kraj, region, miasto) | Vercel Web Analytics (Vercel Inc., USA) - bez cookies, bez śledzenia między dniami |
| Każde wejście | adres IP i dane techniczne żądania | hosting: Vercel Inc. |
| Wczytanie czcionek | adres IP, dane przeglądarki | Google Fonts (Google) |

Przy każdym z tych połączeń dostawca może zapisywać własne logi według swojej polityki.

## Co zostaje na urządzeniu

- ostatnie ustawienia (start, cel, sieci, moc, czas nadłożenia, kilometr postoju) w pamięci przeglądarki (localStorage),
- kopia plików planera w pamięci podręcznej (service worker), żeby strona otwierała się bez sieci.

Usuniesz je, czyszcząc dane strony w przeglądarce (w aplikacji: ustawienia strony albo dane Chrome).

## Linki na zewnątrz

Po kliknięciu przechodzisz do innych serwisów, które mają własne zasady:

- "Nawiguj do ładowarki" - Mapy Google, z położeniem ładowarki,
- "Zgłoś uwagę" - GitHub; formularz jest wstępnie wypełniony miejscem, trasą i adresem strony, zgłoszenia są publiczne,
- baner i logo - sklep amperepoint.pl (link z oznaczeniem, że wejście pochodzi z planera).

## Cel i podstawa prawna

[DO WERYFIKACJI] Świadczenie usługi (liczenie trasy) oraz uzasadniony interes administratora w postaci statystyk i utrzymania działania (art. 6 ust. 1 lit. b i f RODO).

## Przekazywanie poza EOG i okres przechowywania

[DO UZUPEŁNIENIA] Vercel i Google mają siedzibę w USA (podstawa przekazania do potwierdzenia: Data Privacy Framework lub standardowe klauzule umowne). Okres przechowywania statystyk zgodnie z planem Vercel: [OKRES].

## Twoje prawa

Dostęp do danych, sprostowanie, usunięcie, ograniczenie, sprzeciw, przenoszenie oraz skarga do Prezesa UODO. Napisz na [E-MAIL]. Uwaga: statystyk nie łączymy z konkretną osobą.

Data ostatniej zmiany: [DATA]
