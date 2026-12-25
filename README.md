# Spielebörse (NBBV) – Frontend

Oberfläche der **Spielebörse** (https://nbbv-basketball.de/spieleboerse/, Dev `/dev/spieleboerse/`), Vue 3 mit Vite.
Die Spiele kommen von der API [Erikk87/srbasar-backend](https://github.com/Erikk87/srbasar-backend) auf
nbbv-sr-basar.de. Gemeinsame Konventionen für Texte und Design:
[Erikk87/nbbv-webservices](https://github.com/Erikk87/nbbv-webservices) (CLAUDE.md).

Fork von [dirkdrutschmann/srbasar-frontend](https://github.com/dirkdrutschmann/srbasar-frontend) (Remote `upstream`).
Die Ansicht `DesignMvpView.vue` ist seit 2026-09-29 NBBV-eigen: NBBV-Tokens, fünf Schriftstufen (`--mvp-fs-*`,
Grundschrift 16/15/14 px am `html`), nur helles Design. Ballers Club, PayPal, Sentry und die Schalter für andere
Betreiber sind entfernt. Neues aus `upstream` wird **nicht gemergt**, sondern bei Bedarf gezielt übernommen
(Logik ja, Design nein).

## Entwicklung

```bash
npm install
cp .env.sample .env.local   # API-Adresse anpassen
npm run dev
npm test                    # Lint, Tests, Build
```

Einstellungen: `VITE_API_BASE_URL`, `VITE_APP_TITLE`, `VITE_ENABLE_BEZIRK_FILTER` (siehe `.env.sample`).

## Deploy

Nicht aus diesem Repo: `deploy-spieleboerse.yml` in nbbv-webservices baut `dev` bzw. `main` mit
`vite build --mode strato` (Werte aus `.env.strato`) und lädt das Ergebnis auf den Strato-Webspace. Er prüft alle
15 Minuten auf Änderungen. `test.yml` prüft `dev`, `ci-cd.yml` Pull Requests und `main`. Auf `main` nur per PR von `dev`.

## NBBV-eigene Dateien

`.env.strato`, `src/config/links.js` (Links aus dem Admin von nbbv-webservices), `src/components/layout/`, `src/styles/brand-nbbv.css`, `scripts/design-sync.sh` und `src/styles/nbbv/`
(Tokens, Seitenkopf, Schrift: Sync-Kopie aus nbbv-webservices `shared/`, nie von Hand ändern; nachziehen mit
`npm run design:sync`, prüfen mit `npm run design:check`).

## 👨‍💻 Autor

**Dirk Drutschmann**  
📧 [mail@drutschmann.dev](mailto:mail@drutschmann.dev)

## 📄 Lizenz

Dieses Projekt steht unter der **Creative Commons Attribution-NonCommercial 4.0 International License** (CC BY-NC 4.0).

### Was ist erlaubt:
- ✅ **Teilen**: Das Material in jedem Medium oder Format verbreiten
- ✅ **Anpassen**: Das Material remixen, verändern und darauf aufbauen
- ✅ **Open Source**: Das Projekt ist Open Source und kann geforkt werden

### Was ist nicht erlaubt:
- ❌ **Kommerzielle Nutzung**: Das Material darf nicht für kommerzielle Zwecke verwendet werden

### Attribution:
Bei der Nutzung oder Weiterverbreitung muss der Autor genannt werden:
```
Autor: Dirk Drutschmann (mail@drutschmann.dev)
Lizenz: CC BY-NC 4.0
```
