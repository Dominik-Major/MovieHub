<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'

const drawer = ref(false)

const route = useRoute()
const { mdAndUp } = useDisplay()

const navigation = [
  {
    title: 'Domov',
    to: '/',
    icon: 'mdi-home-outline',
  },
  {
    title: 'Filmy',
    to: '/movies',
    icon: 'mdi-movie-outline',
  },
  {
    title: 'Obľúbené',
    to: '/favorites',
    icon: 'mdi-heart-outline',
  },
  {
    title: 'Moje hodnotenia',
    to: '/ratings',
    icon: 'mdi-star-outline',
  },
  {
    title: 'O projekte',
    to: '/about',
    icon: 'mdi-information-outline',
  },
]

function isActive(path: string): boolean {
  if (path === '/') {
    return route.path === '/'
  }

  return route.path === path || route.path.startsWith(`${path}/`)
}

watch(
  () => route.path,
  () => {
    drawer.value = false
  },
)

watch(mdAndUp, (isDesktop) => {
  if (isDesktop) {
    drawer.value = false
  }
})
</script>

<template>
  <v-app-bar color="surface" elevation="0" height="72" class="navbar">
    <v-container class="d-flex align-center py-0">
      <RouterLink to="/" class="brand">
        <v-icon icon="mdi-movie-open" color="primary" size="32" />

        <span class="brand-name"> Movie<span class="text-primary">Hub</span> </span>
      </RouterLink>

      <v-spacer />

      <nav v-if="mdAndUp" class="desktop-navigation">
        <v-btn
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :active="isActive(item.to)"
          :color="isActive(item.to) ? 'primary' : undefined"
          variant="text"
          class="navigation-button"
        >
          {{ item.title }}
        </v-btn>
      </nav>

      <v-btn
        v-else
        icon="mdi-menu"
        aria-label="Otvoriť navigačné menu"
        :aria-expanded="drawer"
        @click="drawer = !drawer"
      />
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-if="!mdAndUp" v-model="drawer" temporary location="right" color="surface">
    <v-list nav>
      <v-list-item
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        :title="item.title"
        :prepend-icon="item.icon"
        :active="isActive(item.to)"
        color="primary"
        @click="drawer = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.navbar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-name {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.desktop-navigation {
  display: flex;
  align-items: center;
  gap: 4px;
}

.navigation-button {
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}
</style>
