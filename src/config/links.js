import { reactive } from 'vue'

// Zentrale Links aus dem Admin der NBBV-Webservices („Zentrale Links“, „Kontaktadressen“), wie shared/links.js.
// Die Werte hier sind nur der Ersatz, falls links/liste.php nicht antwortet (z. B. lokal).
// Schlüssel und Standardadressen: kern/links.php in nbbv-webservices.
export const links = reactive({
  website: 'https://www.nbbv.de',
  impressum: 'https://www.nbbv.de/de/rechtliches/impressum/',
  datenschutz: 'https://www.nbbv.de/de/rechtliches/datenschutz/',
  spieleboerse_anleitung:
    'https://www.nbbv.de/_cache/downloads/7245-ae5046ef98/cms/Abteilungen/Schiedsrichter/Anleitung_SR-Spieleboerse.pdf',
  spieleboerse_regeln:
    'https://www.nbbv.de/_cache/downloads/7243-bae4cf9567/cms/Abteilungen/Schiedsrichter/Durchfuehrungsbestimmungen-SR-Spieleboerse.pdf',
  video_spieleboerse: 'https://youtu.be/-E4-qt-A1A8'
})

export const kontakt = reactive({ support: 'support@nbbv.de' })

/** Übernimmt gültige Adressen aus der Antwort von links/liste.php; alles andere bleibt beim Ersatz. */
export function linksUebernehmen(daten) {
  for (const key of Object.keys(links)) {
    const url = daten?.links?.[key]
    if (typeof url === 'string' && url.startsWith('https://')) links[key] = url
  }
  const support = daten?.kontakt?.support
  if (typeof support === 'string' && support.includes('@')) kontakt.support = support
}

/** Einmal beim Start: liegt neben der Spielebörse, auf Prod /links/, auf Dev /dev/links/. */
export async function linksLaden() {
  try {
    const antwort = await fetch(`${import.meta.env.BASE_URL}../links/liste.php`)
    if (antwort.ok) linksUebernehmen(await antwort.json())
  } catch {
    // Ersatzadressen gelten weiter
  }
}
