# Aplikacja Android (Google Play) - Trusted Web Activity

Aplikacja to ramka na stronę https://planer.amperepoint.com otwieraną przez Chrome bez paska adresu. Zmiany w planerze pojawiają się w aplikacji same, bez nowej wersji w sklepie. Nowy AAB jest potrzebny tylko przy zmianie nazwy, ikony, kolorów, adresu albo wymagań Google (targetSdk).

W repo są: `twa-manifest.json` (konfiguracja Bubblewrap), ten opis, teksty do sklepu (`sklep-play.md`) i szkic polityki prywatności. Projektu Androida, AAB ani kluczy tu nie ma.

## 0. Najpierw wdrożenie strony

Hosting to repo `janampere/amperepoint-tools` (Vercel). Skopiuj do jego katalogu głównego:

| Z tego repo | W amperepoint-tools |
| --- | --- |
| `strona/index.html` | `laduj-i-jedz.html` (jak dotąd) |
| `strona/sw.js` | `sw.js` |
| `strona/manifest.webmanifest` | `manifest.webmanifest` |
| `strona/planer-ikona-*.png` | te same nazwy |
| `strona/miejscowosci.js`, logotypy, `b35-baner.png`, `planer-ikona.png` | te same nazwy |
| `strona/.well-known/assetlinks.json` | `.well-known/assetlinks.json` - dopiero z prawdziwym odciskiem (krok 5) |

Zasady przy każdym następnym wdrożeniu (także przy tygodniowym odświeżaniu danych):

- kopiuj `sw.js` razem ze stroną - `node live.cjs` wpisuje w nim nową wersję cache; bez tego telefony mogą trzymać stare `miejscowosci.js`,
- wszystkie pliki z listy `STATIC` w `sw.js` muszą być na serwerze, inaczej service worker się nie zainstaluje,
- `/index.html` na hostingu nie istnieje (strona jest pod `/` przez rewrite) i service worker tego nie potrzebuje.

Konfiguracja Vercel: obecny `vercel.json` nie wymaga zmian, bo pliki statyczne (także `.well-known/`) są podawane wprost z katalogu. To repo obsługuje kilka hostów, więc te pliki będą widoczne także pod innymi domenami - nie szkodzi. Sprawdź po wdrożeniu:

```sh
curl -I https://planer.amperepoint.com/manifest.webmanifest   # 200
curl -I https://planer.amperepoint.com/sw.js                  # 200, javascript
curl -i https://planer.amperepoint.com/.well-known/assetlinks.json   # 200, application/json, bez przekierowania
```

Potem w Chrome na komputerze: DevTools > Application > Manifest i Service workers (bez błędów).

## 1. Instalacja Bubblewrap

Potrzebny Node.js 18+.

```sh
npm i -g @bubblewrap/cli
bubblewrap doctor
```

Przy pierwszym uruchomieniu Bubblewrap zaproponuje pobranie JDK i Android SDK - zgódź się i zaakceptuj licencje. Używaj najnowszej wersji (starsze budują pod za niski targetSdk, który Play odrzuca).

## 2. Keystore (klucz przesyłania)

Trzymaj go **poza repo**, np. `C:\klucze\planer\`, z kopią w menedżerze haseł (plik i hasła). `keytool` jest w JDK pobranym przez Bubblewrap (`%USERPROFILE%\.bubblewrap\jdk\...\bin`).

```sh
keytool -genkeypair -v -keystore C:\klucze\planer\android.keystore -alias planer -keyalg RSA -keysize 2048 -validity 10000
```

Zgubiony klucz przesyłania da się zresetować w Play Console (przy włączonym Play App Signing), ale to trwa kilka dni.

## 3. Budowanie AAB

```sh
cd android
bubblewrap update --skipVersionUpgrade     # generuje projekt z twa-manifest.json
bubblewrap build --signingKeyPath="C:\klucze\planer\android.keystore" --signingKeyAlias=planer
```

Wynik: `app-release-bundle.aab` (do Play) i `app-release-signed.apk` (do testu). Hasła można podać przez zmienne `BUBBLEWRAP_KEYSTORE_PASSWORD` i `BUBBLEWRAP_KEY_PASSWORD`. Wygenerowane pliki ignoruje `android/.gitignore`.

Kolejna wersja: `bubblewrap update` (podbija `appVersionCode`), `bubblewrap build`, commit zmienionego `twa-manifest.json`. `update` może dopisać lub przestawić pola w tym pliku - to normalne. Przed commitem sprawdź, że nie ma w nim prywatnych ścieżek.

## 4. Test na telefonie

1. W telefonie włącz Opcje programisty > Debugowanie USB, podłącz kablem.
2. `bubblewrap install` (albo `adb install app-release-signed.apk`).
3. Sprawdź: ikona i ekran startowy, trasa, podpowiedzi miejscowości, "Nawiguj do ładowarki" (otwiera Mapy Google), "Zgłoś uwagę", przycisk Wstecz, tryb samolotowy po pierwszym uruchomieniu (komunikat "Brak internetu - trasa wymaga połączenia").

Jeśli na górze widać pasek adresu, Android nie potwierdził powiązania z domeną (krok 5).

## 5. assetlinks.json i odciski SHA-256

Plik `strona/.well-known/assetlinks.json` ma placeholder. Wstaw odciski:

- **Play (wymagany):** Play Console > aplikacja > Test i publikacja > Integralność aplikacji > Podpisywanie aplikacji ("App signing") > "Certyfikat klucza podpisywania aplikacji" > SHA-256. Dostępny po przesłaniu pierwszego AAB.
- **Klucz przesyłania (do testu APK z kroku 4):** `keytool -list -v -keystore C:\klucze\planer\android.keystore -alias planer`.

Obie wartości mogą być naraz w tablicy `sha256_cert_fingerprints`. Odcisk nie jest tajny. Po wdrożeniu sprawdź: https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://planer.amperepoint.com&relation=delegate_permission/common.handle_all_urls - potem odinstaluj i zainstaluj aplikację od nowa.

## 6. Play Console

- Konto deweloperskie (jednorazowo 25 USD). Konto firmowe wymaga numeru D-U-N-S. Nowe konta osobiste przed publikacją muszą przejść zamknięty test z co najmniej 12 testerami przez 14 dni (stan wiedzy z 2026 - sprawdź w konsoli).
- Utwórz aplikację, włącz Play App Signing, prześlij AAB najpierw do testów wewnętrznych.
- Wypełnij: kartę sklepu (`sklep-play.md`), adres polityki prywatności (trzeba ją najpierw opublikować), Bezpieczeństwo danych, ocenę treści, grupę docelową, deklarację reklam.
