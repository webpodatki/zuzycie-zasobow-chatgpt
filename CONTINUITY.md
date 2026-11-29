# ChatGPT Monitor — ciągłość projektu

## Stan
- Linia docelowa: 0.2.0.
- Branch: feature/monitor-0.2.0-data-source-audit.
- Branch main nie jest zmieniany.
- PR #1 / 0.1.3 pozostaje prototypem i oddzielnym wątkiem; nie jest automatycznie bazą 0.2.0.
- Cel: wiarygodny monitor rzeczywistych danych, bez fabrykowania metryk.

## Zasady trwałe
1. Wszystkie metryki muszą mieć dowiedzione źródło.
2. Nie wolno udawać dostępu do wewnętrznej telemetrii OpenAI.
3. Nie odczytywać tokenów sesji/credentials, nie eksportować treści rozmów.
4. Nie używać prywatnych, nieudokumentowanych endpointów.
5. Przetwarzanie lokalne i minimalne permissions.
6. Użytkownik ma być angażowany tylko gdy niezbędny jest test na jego zalogowanej sesji.
7. Każdy kompletny pakiet/archiwum ma aktualizować ten plik, log decyzji, testów i wersję kolejnego pakietu.

## Dziennik
### 2026-11-29 — inicjacja 0.2.0
- Zweryfikowano aktualny main: commit 71b6fe79fcdb28cf8efaa2d9e5496b7a04644ad3; zawiera prototyp 0.1.1, manifest MV3, content script, CSS, test Node i CI.
- PR #1: draft, branch fix/dom-message-detection-0.1.2, head 8b599c4bf116e00dd74ef63d29e782aeb9897fc6; opisuje 0.1.3. Nie scalono.
- Main i PR są utrzymane poza nową linią; utworzono branch 0.2.0.
- W prototypie widoczne są liczby wiadomości i timer oraz stale „Niedostępne” dla limitów/tokenów/procentu; te wartości nie stanowią telemetrii konta.
- Audyt źródeł i implementacja są w toku.

## Kolejny etap
Audyt rzeczywistych źródeł informacji i dostępności danych; nie obiecywać metryk bez dowodu.
