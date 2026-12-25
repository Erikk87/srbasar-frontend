import assert from 'node:assert/strict'
import { test } from 'node:test'
import { kontakt, links, linksUebernehmen } from '../src/config/links.js'

test('zentrale Links: gültige Adressen übernehmen, alles andere beim Ersatz lassen', () => {
  const impressum = links.impressum
  linksUebernehmen({
    links: { spieleboerse_regeln: 'https://www.nbbv.de/neu.pdf', impressum: 'javascript:alert(1)', fremd: 'https://example.org' },
    kontakt: { support: 'hilfe@example.org' }
  })
  assert.equal(links.spieleboerse_regeln, 'https://www.nbbv.de/neu.pdf')
  assert.equal(links.impressum, impressum)
  assert.equal(links.fremd, undefined)
  assert.equal(kontakt.support, 'hilfe@example.org')
})

test('zentrale Links: unbrauchbare Antwort ändert nichts', () => {
  const vorher = { ...links }
  linksUebernehmen(null)
  linksUebernehmen({ links: [] })
  assert.deepEqual({ ...links }, vorher)
})
