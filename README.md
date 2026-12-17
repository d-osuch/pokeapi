# Projekt z wykorzystaniem PokeApi

Aplikacja, która pobiera dane z zewnętrznego API ([PokeApi V2](https://pokeapi.co/)) i wyświetla je w gridzie. Aplikacja umożliwia lokalne wyszukiwanie Pokemonów (**po nazwie**) oraz filtrowanie po ich kategorii (**możliwość zaznaczenia kilku**).

## Stack technologiczny

- [React v19](https://react.dev/) (Javascript)
- [Tailwind CSS](https://tailwindcss.com/) (v4.3)
- [TanStack Query](https://tanstack.com/query/latest) (v5)

## Instalacja zależności

W głównym folderze projektu uruchom komendę `npm i`, aby zainstalować wymagane paczki.

# Uruchomienie

Skopiuj plik `.env.example` i zmień jego nazwę na `.env`. Ustaw odpowiednio zmienne, aby aplikacja działała prawidłowo.

**Produkcja**
W głównym folderze projektu uruchom komendę `npm run build`.
Pliki produkcyjne zostaną utworzone w folderze `dist`.

Jeśli chcesz sprawdzić lokalnie - w głównym folderze projektu uruchom komendę `npm run preview`.
Aplikacja będzie dostępna pod adresem `http://localhost:4173/`

**Lokalnie**
W głównym folderze projektu uruchom komendę `npm run dev`.
Aplikacja będzie dostępna pod adresem `http://localhost:5173/`

## Struktura projektu

Pliki do edycji aplikacji znajdują się w folderze `src`.

Folder zawiera m.in.:

- assets (**główny arkusz styli**, obrazki wykorzystywane w aplikacji, np. pokeball)
- components (podział komponentów aplikacji według systemu **atomic design**)
- constants (**stałe**, które można wielokrtonie wykorzystywać w aplikacji, np. rozmiar obrazków)
- hooks (pliki z **customowymi hookami** - w tym przypadku do ładowania oraz filtrowania danych z zewnętrznego API)
- services (funkcje ułatwiające pobieranie danych z **zewnętrznego API**)
- utils (funkcje, które są uniwersalne do wykorzystania w aplikacji, np. **sortowanie po nazwie**)
- views (widoki aplikacji - obecnie tylko **strona główna**)

# Dokładniejszy opis aplikacji

Kategorie są posortowane **alfabetycznie według nazw**.

Aplikacja wyświetla **6** pierwszych pasujących elementów według **domyślnego sortowania** API. Możliwość załadowania kolejnych elementów (**paginacja po 24**) po kliknięciu w przycisk.

Każdy wyświetlony element (Pokemon) ma swój sprite, nazwę, numer porządkowy, kategorie do których należy wraz z odpowiadającym kolorem tła.

Wyszukiwanie oraz zaznaczenie kategorii zawęża listę Pokemonów, tj. działa z **operacją AND**.

## Aplikacja:

- jest responsywna;
- wykorzystuje semantyczne tagi HTML;
- ma dodatkowe klasy dla interaktywności elementów, np. hover, focus;
