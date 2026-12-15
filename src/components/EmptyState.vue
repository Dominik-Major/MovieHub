<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description: string
    icon?: string
    actionText?: string
  }>(),
  {
    icon: 'mdi-movie-open-outline',
  },
)

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <v-card color="surface" rounded="lg" elevation="0" class="empty-state">
    <v-icon :icon="icon" color="primary" size="64" class="empty-icon" />

    <h2>{{ title }}</h2>

    <p>{{ description }}</p>

    <v-btn v-if="actionText" color="primary" variant="flat" @click="emit('action')">
      {{ actionText }}
    </v-btn>
  </v-card>
</template>

<style scoped>
.empty-state {
  padding: 64px 24px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.empty-icon {
  margin-bottom: 24px;
}

.empty-state h2 {
  font-size: 1.5rem;
  margin-bottom: 12px;
}

.empty-state p {
  color: #9ca3af;
  line-height: 1.6;
  max-width: 500px;
  margin: 0 auto 24px;
}
</style>
