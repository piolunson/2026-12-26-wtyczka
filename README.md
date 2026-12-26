# Wtyczka

Sprawdzisz, czy w danym kraju potrzebujesz adaptera i czy sprzęt na 230 V wolno podłączyć.

## Jak działa

1. Wybierz kraj po polsku albo po angielsku. Można też wziąć popularny kierunek albo listę regionów.
2. Zaznacz wtyczkę: cienki europlug, uziemioną europejską CEE 7/7, brytyjską, amerykańską albo już posiadany adapter.
3. Zaznacz sprzęt: ładowarka 100–240 V, urządzenie tylko na około 230 V albo tylko na około 110 V.
4. Dostajesz dwa niezależne werdykty. Kształt wtyczki i napięcie to nie to samo.

Przykład: w Peru bolce często są amerykańskie, a w gnieździe i tak jest około 230 V. Wtyczka ze Stanów wejdzie, sprzęt na 110 V już nie powinien. W Szwajcarii europlug wchodzi, a gruba wtyczka z Niemiec nie mieści się w typie J. W Japonii ładowarka 100–240 V da radę, suszarka na 230 V nie.

Ostatni kraj, rodzaj wtyczki i zapisane kierunki zostają w `localStorage` tej przeglądarki. Po pierwszym wczytaniu strona działa bez sieci.

## API

Brak. Lista krajów, typów gniazd, napięć i częstotliwości jest wbudowana w `script.js`. Fakty opierają się na publicznych standardach wtyczek IEC (litery A–O) i nominalnych napięciach sieci. To zestawienie orientacyjne, nie projekt instalacji: przed droższym sprzętem sprawdź oznaczenie gniazdka i tabliczkę urządzenia.

## Wersja live

https://piolunson.github.io/2026-12-26-wtyczka/

## Licencja

MIT
