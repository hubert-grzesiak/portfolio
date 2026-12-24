# Big Sur — weryfikacja prototypu

Podgląd lokalny [Big Sur](http://localhost:3000/big-sur). Widok początkowy, bez najechania na link, animacja włączona.

[Makieta](C:/Users/vtenn/.codex/generated_images/01a2934f-b680-7051-84a8-d70fc07b9a52/exec-be465419-a49a-434c-993c-9c9bba5f029e.png) ma 809 × 1944 px. [Pełny widok przeglądarki](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-ref-final.jpg) ma 808 × 1946 px przy oknie 824 × 974 CSS px, obszarze treści 809 px i skali 1×. W [zestawieniu](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-ref-final-vs.png) oba widoki sprowadziłem do 480 × 1150 px. [Detal](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-detail.png) pokazuje nazwisko i kartę w skali 1×, u góry makieta. Dodatkowe widoki obejmują [1440 × 810](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-live.jpg) i [390 × 844](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-mobile-final.jpg).

## Wyniki i poprawki

- P2. [Pierwszy kadr](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-first.jpg) pokazał samolot na krawędzi karty. Po przesunięciu samolotu oraz ograniczeniu szerokości karty względem wysokości okna widać odstęp także przy 16:9.
- P2. W [pierwszym porównaniu](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-ref-first-vs.png) cyprys był przycięty, a odbicie prześwitywało przez podpis projektu. Osobny pionowy obraz, dopasowanie obszaru fal i wyższe krycie szkła w trybie ograniczonej przezroczystości poprawiły kompozycję.
- P2. [Druga próba](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-ref-2-vs.png) pokazała krawędź przy przejściu między sekcjami. Dodatkowa maska wygasza teraz tło na całej szerokości, a karty zachowują rozmycie także przy wyższym kryciu. W końcowym porównaniu przejście jest ciągłe.
- Instrument Serif i Inter zachowują hierarchię, proporcje i jednowierszowe nazwisko. Kremowe napisy na zacienionym zboczu, ciemna nawigacja, ciepłe refleksy, jasna mgła i szklane karty odpowiadają wzorcowi. Pozycje nazwiska i kart, promienie narożników i odstępy sprawdzone w detalu. Na telefonie karta jest pozioma. Teksty i miniatury realizacji wykorzystują dane portfolio.
- P3. Nowe tła mają inne detale kwiatów i grzbietów wzgórz. W ujęciu pionowym nazwisko znajduje się nieco wyżej. Przycisk pauzy jest celowym dodatkiem. Wskaźnik Next.js w lewym rogu pochodzi z trybu deweloperskiego.

## Testy

- W dwóch kadrach przy tej samej pozycji po przewinięciu na początek zmieniały się piksele wody, trawy i chmur. Próbka klifu pozostała nieruchoma. Dwa zrzuty na pauzie były identyczne. Wznowienie oraz przejście View my work do sekcji projektów działają.
- Brak błędów w konsoli. ESLint dla app/big-sur oraz tsc --noEmit przeszły. Test wykonany w przeglądarce przy różnych rozmiarach okna, bez pomiarów na urządzeniach fizycznych. Warstwy wody i trawy wymagają WebGL 2.

## Rozwinięcie projektu o nawigację, usługi i kontakt

[Porównanie z makietą](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-start-vs.png) zestawia pierwotny projekt z dwoma pierwszymi ekranami nowej wersji. [Cała strona](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-ref.jpg) ma 808 × 3191 px przy oknie 824 × 974 CSS px. Nowe elementy poniżej projektów sprawdziłem osobno. Na [dużym ekranie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-desktop.jpg) i [telefonie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-phone.jpg) przycisk Contact jest stale dostępny. Rozbudowane menu i ciemnozielony przycisk są celową zmianą względem makiety.

- P1. Przejście do usług z kontaktu powodowało sporadyczne przekroczenie czasu oczekiwania na aktualizację widoku. Ujednoliciłem odnośniki do sekcji i sprawdziłem kolejno Work, Contact oraz Services z menu na telefonie. Powtórne wybranie tego samego adresu po ręcznym przewinięciu także wraca do celu. Przy 1440 × 810 nagłówek zajmuje około 70 px i sekcja zaczyna się tuż pod nim.
- P2. [Route 66](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-services.jpg), [Grand Canyon](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-canyon.jpg) i [Zion](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-zion.jpg) odpowiadają trzem usługom. Kliknięcie plakatu lub nazwy zmienia wybór. Przycisk z minusem pozwala teraz zwinąć opis. Na [telefonie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-phone-services.jpg) ilustracja mieści się nad opisami.
- P2. [Kontakt](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-contact.jpg) sprawdzony przy 1440 × 810, 912 × 720 i [390 × 844](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-phone-contact.jpg). W [oknie formularza](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/coast-us-phone-modal.jpg) adres mieści się teraz w jednej linii. Otwarcie i zamknięcie sprawdzone bez wysyłania wiadomości.
- Dwie klatki po zmianie fal pokazują ruch wody, trawy i chmur oraz stabilny klif. W ponownym teście nawigacji nie wystąpił kolejny błąd przejścia. ESLint dla zmienionych komponentów i TypeScript dla projektu przeszły bez błędów.

## San Francisco i nowa struktura obu wersji

[San Francisco](http://localhost:3000/san-francisco) i [Big Sur](http://localhost:3000/big-sur) mają osobne krajobrazy i wspólne sekcje portfolio. Poniższe wyniki zastępują wcześniejszy opis plakatów w usługach.

- [Porównanie z załączoną makietą](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-complete-vs.png) zestawia dwa kadry 936 × 1681 px w skali 420 × 755 px każdy. [Cała strona](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-complete.jpg) ma 936 × 3579 px przy oknie 951 × 772 CSS px. Sprawdziłem też [1440 × 810](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-wide-final.jpg) i [390 × 844](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-mobile-final.jpg).
- P2. [Pierwsza wersja](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-qa-vs.png) miała zbyt nisko umieszczoną kartę i mocno błękitne niebo nad projektami. Podniosłem treść, zmieniłem krajobraz drugiego ekranu i poszerzyłem warstwę chmur. W porównaniu z makietą pozostały dodatkowe skróty w menu, kontrolka animacji, bardziej nasycone kwiaty i jaśniejsze tło linku View all. Klatki po zatrzymaniu animacji są identyczne.
- P1. Wspólny styl ikon zwężał wykres GitHuba do 15 px. Po ograniczeniu selektora [pełny rok](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-experience-final.jpg) mieści się w oknie testowym. W [wersji mobilnej](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-mobile-github-final.jpg) pozostał jeden przewijany obszar. Przełączenie na 2025 zmienia dane i podsumowanie.
- Usługi i technologie są widoczne równocześnie. [Pocztówki](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-postcards.jpg) otwierają się w stopce. Zmiana pocztówek działa przyciskami i klawiaturą, Escape zamyka okno. Przetestowałem oba kierunki przełączania krajobrazów w More.
- ESLint, TypeScript i Prettier przeszły. Next.js zgłasza ostrzeżenie o globalnym scroll-behavior przy zmianie trasy. Wspólny układ witryny pozostawiłem bez zmian. Testy wykonano lokalnie w przeglądarce.

## San Francisco — efekty pracy, usługi i doświadczenie

Aktualny [widok strony](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-portfolio-final.jpg) zastępuje wcześniejszy układ z listą technologii. [Porównanie z makietą](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-portfolio-final-vs.png) pokazuje jej pierwsze 936 × 1681 px i ten sam fragment renderu przy oknie 951 × 772 CSS px. Celowe zmiany obejmują krótszą sekcję realizacji, opis korzyści w hero i mniejsze karty. Sprawdziłem również [telefon 390 × 844](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-portfolio-phone.jpg).

- P2. W [pierwszym zestawieniu](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-glass-first-vs.png) karta wciąż była bardzo ciemna. W [drugim](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-glass-final-vs.png) poprawiłem krawędzie i wyraźniej widać załamanie tła. [Zbliżenie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-lens-final.jpg) pokazuje efekt Glass Surface. Filtr pokrywa cały odnośnik zarówno na desktopie, jak i telefonie. W przeglądarkach bez obsługi filtrów SVG komponent stosuje efekt matowego szkła.
- P2. [Pierwszy układ projektów](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-cards-first.jpg) dochodził do dolnej krawędzi. Po zmianie szerokości i odstępów karty kończą się na 767 px w [oknie 1440 × 810](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-cards-final.jpg) i na 750 px w [oknie 1366 × 768](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-cards-laptop.jpg). Wynik dla Pallets Service opisuje pomiar laboratoryjny.
- [Usługi](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-offer-final.jpg) zawierają link prowadzący do rozmowy o projekcie. [Ilustracja Yosemite](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-bridge-final.jpg) łączy kremowe tło z zielenią osi czasu. Poprawiona maska usuwa linię widoczną w [pierwszej próbie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-bridge-first.jpg). Przewijanie uruchamia animacje tylko przy braku preferencji ograniczenia ruchu i dostępności osi czasu CSS.
- [Doświadczenie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-jobs-final.jpg) uwzględnia zakres prac z CV. [Kalendarz](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-calendar-final.jpg) ma limit szerokości 970 px. Wykres zachowuje 897 px przy szerokości okna 1440 px. Sprawdziłem nawigację do usług, doświadczenia i kontaktu w lokalnym podglądzie. ESLint i TypeScript przeszły.

final result: passed

## San Francisco na stronie głównej i archiwum v3

[Zestawienie widoków z kompilacji produkcyjnej](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/v4-all.jpg) obejmuje stronę główną, realizacje, profil, kontakt, blog, narzędzia, wersje, archiwalną stronę główną i błąd 404. [Widoki mobilne](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/v4-mobile.jpg) sprawdziłem w oknie 390 × 844. W archiwum zastosowałem [portretowy kadr v4](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/v4-portrait.jpg) z lokalnego serwera produkcyjnego.

- P1. Skrypt intro v3 pomijał inicjalizację podczas nawigacji klienta. Karty ładują teraz wybraną wersję jako osobny dokument. Po poprawce konsola produkcyjna przy otwieraniu v3 nie zgłosiła błędów. Link Work przewija do sekcji na /v3#work.
- W mobilnym menu realizacji link Services prowadzi do /#services. W pustym formularzu kontaktu pojawiły się cztery komunikaty walidacyjne. Nie wysyłałem wiadomości. Generator adresów zamienił „San Francisco – złota godzina” na „san-francisco-zlota-godzina”.
- Sprawdziłem spis treści artykułu o rozszerzeniach VSCode. TypeScript, ESLint w sprawdzanych plikach oraz kompilacja produkcyjna zakończyły się poprawnie. Next.js wygenerował 114 stron.

final result: passed

## Jasny motyw golden hour

[Widok mobilny bloga i artykułu](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/gold-mobile-pair.jpg) pokazuje oba ekrany przy szerokości treści strony 390 px. [Blog na komputerze](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/gold-blog.jpg), [tekst ze spisem treści](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/gold-reading.jpg), [doświadczenie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/gold-experience.jpg) i [aktywność na GitHubie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/gold-calendar.jpg) pochodzą z lokalnej kompilacji produkcyjnej.

- P2. Zastąpiłem zielone tła kremem i piaskiem, a w nagłówkach usunąłem kursywę. Na telefonie tekst wpisu ma 17 px i interlinię 30 px. Na komputerze szerokość tekstu jest ograniczona do 67 ch.
- P2. Po korekcie CSS cztery tabele w artykule o stronie GTA VI mieszczą się na ekranie 390 px. Na ekranie 320 px dwie szersze tabele przewijają się we własnych kontenerach. Strona pozostaje w granicach ekranu.
- Sprawdziłem przejście z karty do artykułu, przewijanie ze spisu treści oraz walidację pustego formularza. Kompilacja wygenerowała 114 stron. TypeScript i ESLint dla sprawdzanych plików przeszły.

final result: passed

## Pocztówka z San Francisco

[Lot na komputerze](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/paper-flight.mp4) i [lot na telefonie](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/postcard-phone.mp4) nagrałem w przeglądarce z lokalnej kompilacji produkcyjnej.

- Przy zatrzymanym ruchu kartka otwiera się od razu. Escape zamyka okno i przywraca fokus samolocikowi.
- Przy 390 px pola mieszczą się w jednej kolumnie. Przy 320 × 568 px po wyświetleniu trzech komunikatów walidacyjnych treść kartki można przewijać. Przycisk zamknięcia pozostaje widoczny.
- Sprawdziłem walidację pustych pól bez wysyłania e-maila.

final result: passed

## Rozkładanie samolotu

[Nagranie z komputera](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-flight.mp4) i [widok mobilny](C:/Users/vtenn/.codex/visualizations/2026/12/20/01a2934f-b680-7051-84a8-d70fc07b9a52/sf-flight-mobile.mp4) pokazują poprawiony tor lotu i rozłożenie obu skrzydeł przed pojawieniem się pól.

- Sprawdziłem start, nawrót i przejście do formularza przy szerokościach 390, 1024 i 1280 px. Oddzielenie skalowania od przesunięcia usunęło przeskok przy starcie.
- Sprawdziłem ponowne otwarcie, zamykanie klawiszem Escape i natychmiastowe wyświetlenie formularza po zatrzymaniu ruchu.

final result: passed
