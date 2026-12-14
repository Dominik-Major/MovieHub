<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <v-footer color="surface" class="footer">
    <v-container>
      <v-row align="start" class="footer-columns">
        <v-col cols="12" md="4" class="footer-column">
          <RouterLink to="/" class="footer-brand">
            <v-icon icon="mdi-movie-open" color="primary" size="26" />

            <span> Movie<span class="text-primary">Hub</span> </span>
          </RouterLink>

          <p class="footer-description mt-3">
            Tvoj svet filmov na jednom mieste. Objavuj filmy a vytvor si vlastný zoznam obľúbených.
          </p>
        </v-col>

        <v-col cols="12" md="4" class="footer-column">
          <h3 class="footer-heading">Navigácia</h3>

          <div class="footer-links">
            <RouterLink to="/">Domov</RouterLink>
            <RouterLink to="/movies">Filmy</RouterLink>
            <RouterLink to="/favorites">Obľúbené</RouterLink>
          </div>
        </v-col>

        <v-col cols="12" md="4" class="footer-column">
          <h3 class="footer-heading">Informácie</h3>

          <div class="footer-links">
            <RouterLink to="/about"> O projekte </RouterLink>

            <a
              href="https://github.com/Dominik-Major/MovieHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <v-icon icon="mdi-github" size="18" class="mr-1" />
              GitHub repozitár
            </a>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-5" />

      <p class="copyright">
        © {{ currentYear }} MovieHub. Semestrálny projekt – Frontendové technológie.
      </p>
    </v-container>
  </v-footer>
</template>

<style scoped>
.footer {
  flex-grow: 0;
  padding: 24px 0 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1.3rem;
  font-weight: 800;
}

.footer-description {
  max-width: 350px;
  color: rgb(var(--v-theme-secondary));
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer-heading {
  font-size: 1rem;
  margin-bottom: 12px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.9rem;
  color: rgb(var(--v-theme-secondary));
}

.footer-links a:hover {
  color: rgb(var(--v-theme-primary));
}

.copyright {
  text-align: center;
  color: rgb(var(--v-theme-secondary));
  font-size: 0.8rem;
}
.footer-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.footer-links {
  align-items: center;
}

.footer-heading {
  min-height: 26px;
  display: flex;
  align-items: center;
}

.footer-description {
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 959px) {
  .footer-columns {
    row-gap: 24px;
  }
}
</style>
