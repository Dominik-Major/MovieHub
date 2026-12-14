<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <v-container class="text-center py-16">
    <v-icon icon="mdi-movie-open" size="80" color="amber" />

    <h1 class="text-h2 font-weight-bold my-4">MovieHub</h1>

    <p class="text-h6 text-medium-emphasis mb-6">Tvoj svet filmov na jednom mieste.</p>

    <v-btn color="amber" prepend-icon="mdi-check-circle" @click="count++">
      Test aplikácie: {{ count }}
    </v-btn>
  </v-container>
</template>
