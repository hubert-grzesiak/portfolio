# News

Strona /news i kanał /news/feed.xml powstają podczas budowania aplikacji. Wpisy redakcyjne są w stories.json, a pole related wskazuje nazwę pliku z content/blog bez rozszerzenia. Używaj unikalnych slugów. W polu date wpisz czas publikacji w UTC, np. `2026-12-19T23:17:06Z`. Starsze daty YYYY-MM-DD oznaczają północ UTC. Lista, archiwa i RSS pokazują najnowsze publikacje na górze. Po istotnej zmianie tekstu możesz dodać pole modified w tym samym formacie. Aktualizuje ono metadane i mapę strony bez zmiany kolejności publikacji. Zmiany w News nie wymagają aktualizacji Velite.

## Automatyczne aktualizacje

Po dodaniu workflow Daily portfolio news na domyślną gałąź GitHub Actions uruchamia go codziennie o 05:17 UTC. Można go też uruchomić ręcznie na tej gałęzi przez Run workflow. Bot potrzebuje prawa zapisu do gałęzi. Zapisuje tylko zmienione pliki JSON. Aby zobaczyć nowe treści na stronie, hosting musi przebudować projekt z tej gałęzi po commicie bota.

Domyślnie aktualizują się odnośniki Around the web w links.json. Skrypt wybiera maksymalnie dwa nagłówki na temat z ostatnich siedmiu dni. Zachowuje poprzednie linki, gdy brakuje nowych materiałów. Daty przy odnośnikach dotyczą publikacji źródłowych.

## Opcjonalne wpisy AI

Prompt `ARTICLE_PROMPT` w `scripts/news.py` prosi o chwytliwy tytuł oparty na faktach, opis do wyników wyszukiwania i kart, krótki wstęp w `paragraphs` oraz od jednej do trzech sekcji w `sections`. Każda sekcja ma nagłówek `heading` i własne `paragraphs`. Dla bogatych źródeł cel to 300–480 słów, dla krótkich aktualizacji 170–250. Walidator dopuszcza 140–580 słów w treści bez tytułu, opisu i nagłówków. Wpisy bez sekcji nadal się wyświetlają.

Domyślny model to `openai/gpt-6-luna` przez OpenRouter. Lokalnie polecenie `python3 scripts/news.py --briefs` używa zmiennej `OPEN_ROUTER_API_KEY` ze środowiska lub z pliku `.env` w katalogu głównym. Polecenie może zużyć środki i zapisuje wyniki w plikach JSON. Dodanie `--dry-run` pomija zapis, ale nadal wywołuje model, jeśli podano `--briefs`.

GitHub Actions nie korzysta z lokalnego pliku `.env`. W repozytorium otwórz Settings → Secrets and variables → Actions. W zakładce Secrets dodaj sekret `OPEN_ROUTER_API_KEY`. Zmienna `NEWS_TEXT_MODEL` jest opcjonalna. Jeżeli była już ustawiona na innego dostawcę, zmień ją na `openai/gpt-6-luna` lub usuń.

| Usługa | Wartość `NEWS_TEXT_MODEL` | Nazwa sekretu |
| --- | --- | --- |
| OpenRouter | `openai/gpt-6-luna` (domyślnie) | `OPEN_ROUTER_API_KEY` |
| OpenAI bezpośrednio | `gpt-6-luna` | `OPENAI_API_KEY` |
| Google Gemini | np. `gemini-3.5-flash-lite` | `GOOGLE_API_KEY` |

Bez sekretu OpenRouter i bez ustawionej zmiennej modelu workflow aktualizuje tylko odnośniki. Skrypt nie przełącza dostawcy po błędzie. Po uruchomieniu w Actions sprawdź komunikaty `New brief` w kroku odświeżania. Ręczne uruchomienie również może wygenerować płatne wpisy i zapisać je na gałęzi domyślnej.

Po włączeniu skrypt może przekazać wybranemu dostawcy do 6000 znaków publicznego materiału na temat i utworzyć do trzech wpisów dziennie. Wywołania mogą być płatne. Krótkie źródła, powtórki i odpowiedzi niespełniające wymogów są pomijane. Każdy automatyczny wpis ma oznaczenie AI i odsyłacz do źródła. Automat zapisuje wpisy w generated.json bez ręcznej akceptacji. Filtry nie gwarantują poprawności faktów. W razie pomyłki popraw tekst w tym pliku i zachowaj adres źródła, żeby uniknąć ponownego importu.

## Testy lokalne

W katalogu głównym uruchom `python3 -B -m unittest discover -s scripts -p 'test_news.py'`. Potrzebny jest Python 3.10+ oraz curl. Polecenie `python3 scripts/news.py --dry-run` pobiera RSS bez zapisywania plików i bez wywołań modelu. Usuń flagę, żeby odświeżyć linki.
