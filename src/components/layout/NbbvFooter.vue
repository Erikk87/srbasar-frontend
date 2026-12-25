<template>
  <!-- Fußzeile wie in Meldeportal und SR-Abrechnung (nbbv-webservices, footer in shared/components.css):
       Angebot · Maßgeblich · Kontakt/Impressum/Datenschutz -->
  <footer class="nbbv-footer">
    <p>
      Ein Angebot des
      <a :href="links.website" target="_blank" rel="noopener">Niedersächsisch-Bremischen Basketballverbands e.V.</a>
    </p>
    <p>
      Maßgeblich:
      <a :href="links.spieleboerse_regeln" target="_blank" rel="noopener">Durchführungsbestimmungen (PDF)</a>
    </p>
    <p>
      <a :href="contactHref">Kontakt: {{ kontakt.support }}</a>
      · <a :href="links.impressum" target="_blank" rel="noopener">Impressum</a>
      · <a :href="links.datenschutz" target="_blank" rel="noopener">Datenschutz</a>
    </p>
    <p class="nbbv-footer-credit">
      Basiert auf
      <a href="https://github.com/dirkdrutschmann/srbasar-frontend" target="_blank" rel="noopener">SR Basar</a>
      von Dirk Drutschmann
    </p>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { kontakt, links } from '@/config/links.js'

const contactHref = computed(() => `mailto:${kontakt.support}?subject=${encodeURIComponent('NBBV-Spielebörse')}`)
</script>

<style scoped>
/* Werte wie footer in nbbv-webservices/shared/components.css */
.nbbv-footer {
  width: 100%;
  margin-top: 24px;
  padding: 10px;
  color: var(--nbbv-muted);
  font-size: var(--mvp-fs-small, 0.85rem);   /* Stufe „klein“ wie in den anderen Diensten */
  line-height: 1.35;
  text-align: center;
}

.nbbv-footer p {
  max-width: 75ch;
  margin: 4px auto;
  /* app.css des Originals färbt alle Absätze weiß (altes dunkles Layout) */
  color: inherit;
}

.nbbv-footer a {
  color: var(--nbbv-navy);
  font-weight: 600;
}

.nbbv-footer a:hover {
  color: var(--nbbv-orange);
}

.nbbv-footer-credit {
  color: var(--nbbv-muted-2);
}

.nbbv-footer-credit a {
  font-weight: 400;
}
</style>
