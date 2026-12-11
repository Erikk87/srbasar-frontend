#!/usr/bin/env bash
# Holt Tokens, Seitenkopf und Schrift des NBBV-Designsystems aus dem Repo nbbv-webservices (shared/) nach src/styles/nbbv/.
# components.css kommt bewusst nicht mit (die Spielebörse hat eigene Knöpfe und Felder in DesignMvpView.vue).
# Voraussetzung: nbbv-webservices liegt als Nachbarordner (../nbbv-webservices) oder NBBV_WEBSERVICES zeigt darauf.
#   scripts/design-sync.sh            kopiert
#   scripts/design-sync.sh --pruefen  vergleicht mit shared/ (Exit 1 bei Abweichung); ohne nbbv-webservices nur die
#                                     Prüfsummen der Kopie (erkennt Handänderungen, so auch in der CI)
# Änderungen am Design gehören nach nbbv-webservices shared/, nie in die Kopie; Anpassungen der Spielebörse in brand-nbbv.css.
set -euo pipefail
cd "$(dirname "$0")/.."
quelle="${NBBV_WEBSERVICES:-../nbbv-webservices}"
if [ ! -x "$quelle/design/sync.sh" ]; then
  if [ "${1:-}" = --pruefen ]; then
    echo "nbbv-webservices nicht gefunden ($quelle), prüfe nur die Prüfsummen der Kopie"
    cd src/styles/nbbv && exec shasum -a 256 --quiet -c PRUEFSUMMEN
  fi
  echo "nbbv-webservices nicht gefunden ($quelle)"; exit 2
fi
if [ "${1:-}" = --pruefen ]; then (cd src/styles/nbbv && shasum -a 256 --quiet -c PRUEFSUMMEN); fi
exec "$quelle/design/sync.sh" --tokens "$@" src/styles/nbbv
