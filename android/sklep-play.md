# Karta w Google Play (PL)

## Tytuł (max 30)

Ładuj i jedz - planer EV

## Krótki opis (max 80)

Szybkie ładowarki przy McDonald's, KFC i Burger King na Twojej trasie.

## Pełny opis (max 4000)

Jedziesz elektrykiem w dłuższą trasę i chcesz zjeść w czasie ładowania? Wpisz start i cel, a planer pokaże, gdzie po drodze szybka ładowarka stoi obok McDonald's, KFC albo Burger Kinga.

CO ROBI
- Liczy trasę między dwiema miejscowościami w Polsce (możesz też wpisać adres).
- Pokazuje postoje na mapie i na liście: na którym kilometrze, która restauracja, jaka moc ładowarki, ile stanowisk, jaki operator.
- Podaje szacowany czas dojścia pieszo i ile minut nadłożysz.
- Pozwala wybrać sieci restauracji, minimalną moc (50, 100 lub 150 kW), ile możesz nadłożyć (5 lub 10 minut) i po ilu kilometrach chcesz stanąć.
- Otwiera nawigację do wybranej ładowarki w Mapach Google.
- Pozwala zgłosić, że coś się nie zgadza na miejscu (formularz GitHub, wymaga konta; można też napisać na hello@amperepoint.com).

SKĄD SĄ DANE
- Ładowarki: Ewidencja Infrastruktury Paliw Alternatywnych (EIPA) prowadzona przez Urząd Dozoru Technicznego - złącza CCS od 50 kW, stacje czynne.
- Restauracje i drogi: © autorzy OpenStreetMap.
- Miejscowości: GeoNames.
- Wyznaczanie trasy: OSRM.

CZEGO NIE ROBI
Nie pokazuje, czy ładowarka jest wolna albo sprawna, nie pokazuje cen ani godzin otwarcia. Przed postojem sprawdź to w aplikacji operatora. W rejestrze brakuje części stacji, więc postojów może być więcej. Do policzenia trasy potrzebny jest internet. Czas przejazdu nie uwzględnia korków.

ZA DARMO, BEZ REJESTRACJI
Bez konta i bez logowania. Aplikacja nie pobiera lokalizacji z telefonu. Na dole strony jest reklama przenośnej ładowarki AmperePoint.

Aplikacja nie jest powiązana z McDonald's, KFC ani Burger King. Nazwy i znaki należą do ich właścicieli. Nie jest też aplikacją urzędową i nie reprezentuje UDT; dane pochodzą z publicznego rejestru https://eipa.udt.gov.pl.

## Kategoria

Mapy i nawigacja. Kontakt: hello@amperepoint.com. Strona: https://planer.amperepoint.com

## Grafiki do przygotowania

- Ikona 512x512: `strona/planer-ikona-512.png` (lepiej wyeksportować z wektora).
- Grafika wyróżniająca 1024x500 (nowa; `planer-og.png` ma inne proporcje).
- Zrzuty z telefonu, min. 2, najlepiej 5-6, pionowo 1080x1920:
  1. Start: pola Skąd i Dokąd, filtry.
  2. Policzona trasa z mapą i nagłówkiem "Stań po ... km".
  3. Lista postojów z rozwiniętym przyciskiem "Nawiguj do ładowarki".
  4. Podpowiedzi miejscowości przy wpisywaniu.
  5. Filtr mocy 150 kW na długiej trasie.
  6. Lista ładowarek według autostrad (dół strony).
- Unikaj dużych logotypów sieci w grafikach promocyjnych (ryzyko odrzucenia za znaki towarowe).

## Formularz "Bezpieczeństwo danych" - szkic, do weryfikacji

Na podstawie kodu: brak kont, brak cookies, brak dostępu do lokalizacji urządzenia i uprawnień, brak SDK reklamowych. Dane wychodzące z telefonu: współrzędne wpisanych miejsc (serwery OSRM), tekst wyszukiwanego adresu (Nominatim, Photon), statystyki wejść Vercel Web Analytics razem z adresem strony, który zawiera start i cel (`?z=...&do=...`), oraz adres IP widoczny dla hostingu, tych serwerów i Google Fonts.

| Pytanie | Proponowana odpowiedź | Uzasadnienie |
| --- | --- | --- |
| Czy zbierasz lub udostępniasz dane? | Tak | zapytania tras i analityka |
| Szyfrowanie w transmisji | Tak | wszystko po HTTPS |
| Tworzenie konta | Nie ma kont | |
| Usunięcie danych na prośbę | Kontakt e-mail [E-MAIL] - potwierdzić | nie ma kont; statystyki są zagregowane |
| Lokalizacja przybliżona | Zbierana; analityka | Vercel wyznacza kraj/region/miasto z IP |
| Lokalizacja dokładna | Nie | aplikacja nie czyta GPS |
| Aktywność w aplikacji - historia wyszukiwania | Zbierana i udostępniana; działanie aplikacji, analityka; wymagana | start i cel trafiają do serwerów tras i adresów oraz w adresie strony do analityki |
| Aktywność w aplikacji - interakcje | Zbierana; analityka | odsłony strony |
| Dane osobowe - adres | Do decyzji | użytkownik może wpisać swój adres jako start; ostrożnie: zadeklarować jako opcjonalny |
| Identyfikatory urządzenia, dane finansowe, kontakty, zdjęcia, diagnostyka | Nie | |

Uwaga: publiczne serwery OSRM, Nominatim i Photon nie mają z nami umowy powierzenia, dlatego zaznaczone "udostępniane". Google dopuszcza wyjątek dla przekazania w wyniku działania użytkownika - decyzję zostawiam osobie odpowiedzialnej.

## Pozostałe deklaracje

- Reklamy: zalecam "Tak" (baner własnego produktu w aplikacji) - zweryfikować w opisie pytania w Play Console.
- Ocena treści: narzędzie / mapy, brak treści wrażliwych, brak komunikacji między użytkownikami.
- Grupa docelowa: 18+ (kierowcy), aplikacja nie jest dla dzieci.
