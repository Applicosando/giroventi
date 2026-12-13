# Giroventi

**Eventi vicino a te, in tutta la città.** Mercatini, concerti, mostre, teatro ed eventi su mappa, con ricerca per zona/città/regione, “Vicino a me” e parcheggi consigliati.

Versione statica (PWA) pensata per **GitHub Pages**: nessun server, nessun tracker, nessuna analytics.

- Sito: https://provola545.github.io/giroventi/
- Dati eventi: `events.json` (67 eventi verificati al 13 dicembre 2026: Roma e dintorni, Milano, Napoli, Firenze, Bologna, tutti con parcheggi consigliati)

## Struttura

| File | Cosa fa |
|---|---|
| `index.html` | Pagina principale (mappa, ricerca, filtri, schede) |
| `style.css` / `app.js` | Stili e logica (Leaflet + OpenStreetMap via CDN) |
| `events.json` | Dataset eventi: titolo, categoria, città/regione/zona, coordinate, date, orari, prezzo, descrizione, fonte, parcheggi |
| `manifest.webmanifest`, `icon.svg`, `sw.js` | PWA installabile sulla schermata home |
| `privacy.html`, `cookie.html`, `termini.html` | Pagine legali (segnaposto da compilare prima della pubblicazione definitiva) |
| `.github/workflows/pages.yml` | Deploy automatico su GitHub Pages a ogni push su `main` |

Tutti i percorsi sono relativi: il sito funziona sotto il sottopercorso `/giroventi/`.

## Aggiornare gli eventi

1. Aggiorna `events.json` mantenendo lo stesso formato (`updatedAt`, `count`, `events[]`).
2. Commit e push su `main`: GitHub Actions pubblica la nuova versione.

Ogni evento deve avere coordinate, link alla fonte (`sourceUrl`) e almeno un parcheggio consigliato. Le immagini devono essere URL pubblici stabili; in assenza, l'app mostra un segnaposto grafico per categoria.

## Limiti noti

- GitHub Pages è statico: la ricerca di una città/regione non ancora presente in `events.json` mostra uno stato onesto “non ancora caricati”; la copertura si allarga aggiornando il dataset.
- La posizione dell'utente resta sul dispositivo e serve solo a ordinare per distanza.

## Prossimi passi verso il Play Store

Dominio proprio collegato a Pages, compilazione dei segnaposto legali, pacchetto Android (TWA/AAB), account Play Console, scheda store e test chiuso.
