# ChatGPT Monitor — ciągłość projektu

## Stan
- Linia docelowa: 0.2.0 (przyjęta strategia etapowa: źródło dowodowe najpierw, integracja później; rozważ 0.3.x tylko jeśli architektura wymaga).
- Branch: feature/monitor-0.2.0-data-source-audit.
- main pozostaje bez zmian.
- PR #1 / prototyp 0.1.x pozostaje oddzielny.
- Cel: wiarygodny monitor rzeczywistych danych, bez fabrykowania metryk.

## Zasady trwałe
1. Każda metryka musi mieć udokumentowane, weryfikowalne źródło.
2. Nie udawać dostępu do wewnętrznej telemetrii.
3. Nie odczytywać tokenów sesji, cookies, credentials ani treści rozmów poza koniecznym, jawnie dozwolonym DOM; bez przechwytywania ruchu.
4. Nie używać prywatnych, nieudokumentowanych endpointów.
5. Minimalne permissions, lokalne przetwarzanie.
6. Użytkownik angażowany tylko wtedy, gdy konieczny test na jego zalogowanej sesji.
7. Pakiety archiwalne zawierają log decyzji, testów, wersję i następny etap.

## Dziennik
### 2026-11-29 — inicjacja 0.2.0
- Branch 0.2.0 utworzony; main i PR prototypowe pozostają nietknięte.
- Audyt wstępny: Help Center opisuje Settings → Usage; rzeczywista struktura DOM i zakres danych wymagają weryfikacji.
- Dodano konserwatywny ekstraktor tekstu provider-rendered UI oraz testy Node.

### 2026-11-29 — naprawa testów ekstraktora
- CI runs #26 i #27 fail: ekstraktor uwzględniał nagłówki „Settings”/„Usage” jako metryki, przez co testy otrzymywały 3 pozycje zamiast 2.
- Poprawka: pomijanie nagłówków ogólnych; nadal zachowywanie linii szczegółowych bez konwersji lub wyliczeń.
- Rozszerzono testy o Windows CRLF, pustą treść, nagłówki, timestamp i polskie etykiety.
- To testy ekstraktora tekstowego, nie dowód odczytu na żywej stronie ani integracji extension.

## Następny etap
1. Potwierdzić testy CI po poprawce.
2. Przeprowadzić audyt i bezpieczną walidację źródła UI/DOM w realnej sesji (wymaga dostępnego, nieblokowanego testu).
3. Dopiero potem integracja z extension, build ZIP i test instalacji.
