# Zużycie zasobów ChatGPT

**Lekki pasek postępu rozmowy z uczciwym opisem danych.** Rozszerzenie Chromium Manifest V3 dodaje nad rozmową pasek statusu, czas od wysłania wiadomości, szczegóły obserwowanych wiadomości oraz prywatny punkt kontrolny zapisany lokalnie.

## Status danych

| Wartość | Status | Źródło i ograniczenia |
| --- | --- | --- |
| Liczba widocznych wiadomości użytkownika i odpowiedzi | Zmierzona w DOM | Tylko elementy załadowane w bieżącej stronie; nie obejmuje ukrytych ani niezaładowanych wiadomości. |
| Czas bieżącej odpowiedzi | Zmierzony lokalnie | Od wykrycia wysłania; przy nawigacji lub przeładowaniu pomiar zaczyna się od nowa. |
| Stan generowania | Obserwowany w DOM | Wykrywany po przycisku zatrzymania i zmianach strony; selektory mogą wymagać aktualizacji po zmianach ChatGPT. |
| Procent wykonania zadania | Niedostępny | Strona nie udostępnia planu zadań ani rzeczywistego procentu. Rozszerzenie pokazuje obserwowany stan odpowiedzi i czas, bez zgadywania liczby. |
| Limity godzinowe i tygodniowe | Niedostępne | Rozszerzenie nie odczytuje nieudokumentowanych endpointów ani danych konta. Nie pokazuje zmyślonych limitów. |
| Tokeny i zajętość kontekstu | Niedostępne | Nie są ujawniane przez standardowe elementy DOM rozmowy. |

W panelu „Szczegóły” każda kategoria ma opis źródła. Punkt kontrolny służy do ręcznego zapisania krótkiej notatki; pozostaje w magazynie lokalnym przeglądarki. Pasek można ukryć przyciskiem × i przywrócić skrótem **Ctrl+Shift+U**.

## Instalacja deweloperska

1. Pobierz lub sklonuj repozytorium.
2. Otwórz `chrome://extensions` albo `edge://extensions`.
3. Włącz tryb dewelopera i wybierz **Załaduj rozpakowane**.
4. Wskaż katalog projektu, otwórz lub odśwież kartę `chatgpt.com`.

Rozszerzenie działa wyłącznie na `chatgpt.com` i `chat.openai.com`. Nie wymaga konta ani klucza API, nie wysyła danych siecią. Lokalny punkt kontrolny jest przechowywany przez `chrome.storage.local`.

## Testy

Wymagany Node.js 20 lub nowszy. Uruchom `npm test` (albo `node --test`, bez instalowania zależności).

## Wersjonowanie

Projekt jest niezależny od repozytorium źródłowego. Wersja aplikacji znajduje się w `manifest.json` i `package.json`; historia zmian jest w [CHANGELOG.md](CHANGELOG.md). Wydania używają tagów `vMAJOR.MINOR.PATCH`.

## Pochodzenie i licencja

Pomysł na pasek postępu i szczegóły zasobów nawiązuje do [zuzycie-zasobow](https://github.com/webpodatki/zuzycie-zasobow), moda Rafała Kotyły dla Claude Code. Ten projekt jest niezależną implementacją rozszerzenia przeglądarki; nie kopiuje kodu integracji Claude Code. Repozytorium referencyjne jest dostępne na licencji MIT, a niniejszy projekt zachowuje wymagane przypisanie autora i treść licencji. Zob. [LICENSE](LICENSE).
