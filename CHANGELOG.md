# Historia zmian

## 0.1.3 — 2026-11-29

- Rozszerzone wykrywanie wiadomości o markery nowego app-shell ChatGPT (search-unit, user-bubble i assistant markdown).
- Rozszerzone wykrywanie edytora oraz wysyłania przez Enter, submit i przycisk.
- Test regresyjny dla nowego układu DOM.
- Inicjalizacja stanu nie uznaje wczytanej, zakończonej rozmowy za aktywne zadanie.

## 0.1.2 — 2026-11-29

- Naprawa wykrywania wiadomości: monitor korzysta z selektorów autorów i awaryjnie z elementów tur rozmowy.
- Szczegóły pokazują źródło wykrywania wiadomości.
- Zachowano transparentne oznaczenie limitów, tokenów i procentu zadania jako niedostępnych, bez odpytywania nieudokumentowanych endpointów.

## 0.1.1 — 2026-11-29

- Status procentu wykonania, limitów oraz tokenów/kontekstu jest stale widoczny na pasku.
- Szczegóły wyjaśniają, dlaczego te wartości są niedostępne.

## 0.1.0 — 2026-11-29

- Pierwsza wersja rozszerzenia Chromium MV3.
- Pasek stanu, szczegóły źródeł danych i lokalny punkt kontrolny.
- Limity i zajętość kontekstu oznaczane jako niedostępne, gdy strona ich nie ujawnia.
- Procent ukończenia zadania pozostaje niedostępny; pasek nie zgaduje tej wartości.
