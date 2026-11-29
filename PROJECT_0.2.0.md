# ChatGPT Monitor — projekt 0.2.0

## Cel
Zbudować rozszerzenie Chromium monitorujące wyłącznie rzeczywiste, weryfikowalne dane o stanie użycia ChatGPT, które są dostępne w zalogowanej sesji lub widocznym interfejsie. Nie wolno generować ani estymować limitów, procentów, tokenów ani innych metryk i prezentować ich jako danych rzeczywistych.

## Zasady
- Źródło każdej metryki musi być identyfikowalne i przetestowane.
- Brak danych oznacza jawny stan „Niedostępne”, nie wartość zastępczą.
- Preferowane przetwarzanie lokalne; bez wysyłania rozmów, treści, danych konta ani telemetryki na zewnętrzne serwery.
- Nie przechwytujemy credentiali, tokenów sesji, ani nie korzystamy z nieudokumentowanych prywatnych endpointów.
- Minimalne uprawnienia rozszerzenia; kontrola zakresu i prywatności.
- Projekt 0.2.0 stanowi nową linię; 0.1.x jest prototypem/referencją.
- Praca prowadzona na branchu; nie scalaj do main bez wyraźnej zgody użytkownika.

## Kryteria wydania
1. Zidentyfikowane i udokumentowane źródła danych wraz z testami ich rzeczywistej dostępności.
2. Brak niezweryfikowanych lub sztucznie wytworzonych metryk.
3. Testy jednostkowe, regresyjne, bezpieczeństwa i walidacji manifestu.
4. Instalowalny pakiet Chromium, testy i dokumentacja.
5. Udokumentowane ograniczenia oraz testy, których nie można przeprowadzić bez zalogowanej sesji użytkownika.

## Plan
- Audyt repozytorium, prototypów i źródeł.
- Ocena dostępnych danych UI i publicznie udokumentowanych możliwości.
- Architektura lokalna i minimalne uprawnienia.
- Implementacja i testy.
- Pakiet, log, handoff/ciągłość projektu.
