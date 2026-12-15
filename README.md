# MovieHub

MovieHub je moderná webová aplikácia určená na prehliadanie filmov, vyhľadávanie filmových informácií, vytváranie zoznamu obľúbených filmov a ich hodnotenie.

Projekt vznikol ako semestrálny projekt z predmetu Frontendové technológie.

## Funkcionalita

- Domovská stránka s odporúčanými a najlepšie hodnotenými filmami.
- Filmový katalóg obsahujúci 25 filmov.
- Vyhľadávanie filmov podľa názvu.
- Filtrovanie podľa žánru a roku vydania.
- Zoraďovanie filmov.
- Detail filmu s opisom, základnými informáciami, réžiou a hereckým obsadením.
- Odporúčanie podobných filmov.
- Pridávanie a odstraňovanie obľúbených filmov.
- Používateľské hodnotenie filmov na stupnici od 1 do 10.
- Prehľad vlastných hodnotení a ich priemer.
- Perzistentné ukladanie používateľských údajov.
- Responzívny dizajn.

## Použité technológie

- Vue.js 3
- Composition API
- TypeScript
- Vue Router
- Pinia
- Vuetify
- HTML5
- CSS3
- Vite
- LocalStorage
- TMDB API

## Inštalácia a spustenie

Naklonovanie repozitára:

    git clone https://github.com/Dominik-Major/MovieHub.git
    cd MovieHub

Inštalácia závislostí:

    npm install

Spustenie vývojového servera:

    npm run dev

Kontrola TypeScript typov:

    npm run type-check

Vytvorenie produkčnej verzie:

    npm run build

## Architektúra aplikácie

Aplikácia využíva komponentovú architektúru frameworku Vue.js a Composition API.

Navigácia medzi jednotlivými podstránkami je zabezpečená pomocou Vue Router. Správa globálneho stavu je realizovaná pomocou Pinia.

Filmové údaje sú uložené v lokálnom JSON súbore. Obľúbené filmy a používateľské hodnotenia sú ukladané do LocalStorage, vďaka čomu zostávajú zachované aj po obnovení stránky.

Aplikácia nevyžaduje vlastný backend ani databázový server.

## Zdroje a autorské práva

Filmové plagáty sú poskytované prostredníctvom The Movie Database (TMDB).

https://www.themoviedb.org/

This product uses the TMDB API but is not endorsed or certified by TMDB.

MovieHub je nekomerčný vzdelávací projekt. Autorské práva k filmovým plagátom patria ich príslušným vlastníkom.

## Autor

Dominik Major

Predmet: Frontendové technológie

Rok: 2026
