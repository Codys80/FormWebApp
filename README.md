# Część II. Aplikacja Web 

### Wykonaj aplikację internetową typu front-end obsługującą formularz z zastosowaniem dostępnego na stanowisku egzaminacyjnym frameworka Angular lub biblioteki React. Zastosuj bibliotekę Bootstrap do zdefiniowania stylu formularza. 

## Założenia aplikacji 
#### ‒ Aplikacja składa się z jednego komponentu formularza. 


#### Formularz składa się z:  
 - pola edycyjnego i jego etykiety o treści „Tytuł filmu” 
 - listy rozwijalnej i jej etykiety o treści „Rodzaj” 
 - przycisku „Dodaj” 
 - Lista rozwijalna ma 5 opcji:  
    - Pustą 
    - Komedia o wartości 1 
    - Obyczajowy o wartości 2 
    - Sensacyjny o wartości 3 
    - Horror o wartości 4 
 - Aplikacja w stanie początkowym wyświetla puste pola formularza 
 - Po wybraniu przycisku „Dodaj” jest generowane zdarzenie, które ma za zadanie wypisanie danych z formularza w konsoli przeglądarki (w miejscu trzech kropek wartości pól formularza) 
 
#### Strona jest formatowana stylem: body { padding: 20px; } 
#### Elementy formularza są formatowane stylami biblioteki Bootstrap. Szablon HTML formularza należy zbudować sugerując się pomocą zamieszczoną w Tabeli 1. Należy zastosować znaczące nazwy dla identyfikatorów pól formularza 
#### Aplikacja powinna być zapisana czytelnie, z zachowaniem zasad czystego formatowania kodu, należy stosować znaczące nazwy zmiennych i funkcji. 
#### Dokumentacja do programu wykonana zgodnie z wytycznymi z części III zadania egzaminacyjnego. 
 
## Kryteria oceny 
 
### Ocena 1 
- Brak projektu lub projekt w ogóle nie uruchamia się 
- Brak formularza lub tylko fragment kodu bez funkcjonalności 
- Brak konfiguracji frameworka (Angular/React) 
 
#### Ocena 2 
- Projekt uruchamia się, ale z błędami 
- Formularz częściowo widoczny z podstawowymi polami (tylko "Tytuł filmu" lub bez listy rozwijanej) 
- Dodany przycisk "Dodaj". Dane wyświetlają się w konsoli po kliknięciu 
- Brak lub minimalne użycie Bootstrap 
 
#### Ocena 3 
- Aplikacja działa bez krytycznych błędów 
- Formularz zawiera pole "Tytuł filmu" i listę rozwijaną "Rodzaj" 
- Lista rozwijalna ma przynajmniej 3 kategorie filmowe 
- Przycisk "Dodaj" działa i wyświetla dane w konsoli (choć format może być niepełny) 
- Podstawowe stylowanie Bootstrap zastosowane (klasy form-control, btn) 
- Formularz wyświetla puste pola w stanie początkowym 
 
#### Ocena 4 
- Aplikacja w pełni funkcjonalna zgodnie z poleceniem 
- Formularz zawiera wszystkie wymagane elementy: pole "Tytuł filmu", listę rozwijaną "Rodzaj" z przyciskiem "Dodaj" 
- Lista rozwijalna zawiera wszystkie 5 opcji (pusta, Komedia 1, Obyczajowy 2, Sensacyjny 3, Horror 4) 
- Dane wyświetlają się poprawnie w konsoli w odpowiednim formacie (Angular: {tytuł: "...", kategoria: "..."} lub React:    - tytuł: ...; rodzaj: ...) 
- Kompletne stylowanie Bootstrap na wszystkich elementach formularza 
- Formatowanie strony z body { padding: 20px; } 
- Kod czytelny ze znaczącymi nazwami identyfikatorów i funkcji 
 
#### Ocena 5 
-  Wszystkie wymagania z oceny 4 spełnione 
- Profesjonalna struktura projektu i czysty kod zgodny z best practices 
- Kompletna dokumentacja zgodna z wytycznymi części III zadania egzaminacyjnego 
- Archiwum web.zip przygotowane z plikami źródłowymi 
- Zastosowanie zaawansowanych technik formatowania i stylowania Bootstrap 
- Kod napisany czytelnie z zastosowaniem zasad czystego kodu (znaczące nazwy zmiennych, funkcji, komentarze tam gdzie potrzebne) 
- Aplikacja nie tylko działa, ale jest wykonana w sposób profesjonalny i estetyczn 