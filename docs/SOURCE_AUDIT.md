# Audyt źródeł danych — 0.2.0 (wstępny)

Data: 2026-11-29

## Potwierdzone przez dokumentację dostawcy
OpenAI Help Center wskazuje Settings → Usage jako miejsce prezentowania bieżącego usage allowance i resetów (artykuł „Understanding ChatGPT and Codex usage limits”, aktualizacja 2 dni temu). Dokumentacja wskazuje także, że limity zależą od planu, modelu i ustawień/workspace, a nie od stałej liczby wiadomości.

Źródła:
- https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits
- https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt
- https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq

## Wniosek dla extension
Najbardziej wiarygodny, defensywny wariant to monitorować dane wyświetlane przez dostawcę w UI, w szczególności Settings → Usage, o ile w danej wersji UI występują i są dostępne dla konta użytkownika. Content script powinien:
- obserwować wyłącznie DOM renderowany przez stronę;
- nie wykonywać requestów do API, nie czytać cookies/storage/tokenów, nie przechwytywać network traffic;
- wykrywać pola tylko na podstawie jawnych etykiet/struktury UI i walidować odczyt;
- wyświetlać wartość, etykietę źródła (OpenAI UI / Settings → Usage), datę odczytu i poziom wiarygodności;
- nie pokazywać odczytu jako aktualnego, jeśli pole nie zostało znalezione lub jego struktura jest niejednoznaczna;
- nie udawać procentu wykorzystania, jeżeli UI pokazuje tylko limit lub reset;
- nie próbować wnioskować o tokenach/context window ani planie z długości wiadomości.

## Status
Dokumentacja dostawcy potwierdza istnienie Settings → Usage, lecz nie potwierdza na tym etapie, że wszystkie wymagane metryki (procenty, reset, rozbicie per model, tokeny kontekstu) są obecne i dostępne w DOM każdej wersji interfejsu. Wymaga eksperymentalnej weryfikacji w przeglądarce użytkownika.