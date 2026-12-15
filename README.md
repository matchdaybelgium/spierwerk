# Spierwerk

Een fitnesswebsite in gewoon HTML, CSS en JavaScript. Geen backend, geen installatie, geen build-stap.

## Lokaal openen

Dubbelklik op `index.html`.

## Online zetten met GitHub Pages

1. Maak op GitHub een nieuwe, publieke repository.
2. Upload de **inhoud** van deze map, zodat `index.html` bovenaan staat.
3. Ga naar **Settings > Pages**, kies bij Source **Deploy from a branch**, branch `main` en map `/ (root)`.
4. Na ongeveer een minuut staat je site op `https://<gebruikersnaam>.github.io/<repository>/`.

## Structuur

| Map | Inhoud |
| --- | --- |
| `js/data/` | Oefeningen, spieren en tekening, voeding, splits en tips |
| `js/logic/` | Opslag, automatische planning, voedingsberekening, voortgang |
| `js/ui/` | Gedeelde onderdelen: vensters, iconen, lichaam, rusttimer |
| `js/pages/` | Eén bestand per pagina (Spierkaart en Oefeningen samen in `map.js`) |
| `css/` | `base` (kleuren, indeling), `components`, `pages`, `print` |

## Uitbreiden

- **Oefening toevoegen:** zet een regel in `js/data/exercises.js` bij het juiste spierdeel. Het formaat staat bovenaan. De naam bepaalt het id: hernoem je een oefening, dan verdwijnt ze uit bestaande planningen.
- **Maaltijd of product toevoegen:** `js/data/foods.js`.
- **Sets, herhalingen, splits of tips wijzigen:** `js/data/program.js`.
- **Accentkleur wijzigen:** `--accent`, `--accent-tekst` en `--accent-zacht` in `css/base.css`.

## Gegevens

Alles staat in de `localStorage` van je browser, onder de sleutel `spierwerk.v1`. Je gegevens verlaten je toestel niet. Ze worden ook niet gedeeld tussen je gsm en je laptop, en verdwijnen als je je browsergegevens wist.

De lettertypes komen van Google Fonts. Zonder internet gebruikt de site een gewoon systeemlettertype.

## Foto's en video's

De foto's komen van [free-exercise-db](https://github.com/yuhonas/free-exercise-db) en worden van een externe server geladen; ze staan niet in dit project. **De makers melden dat de auteursrechten op die foto's niet vaststaan.** Zet je de site publiek online en wil je geen risico, zet dan `fotosAan` op `false` in `js/data/media.js`. De videoknop (een zoekopdracht op YouTube) blijft dan werken.

Eigen foto's gebruiken? Zet ze in een map met per oefening `0.jpg` en `1.jpg`, en pas `basis` en `foto` aan in hetzelfde bestand.