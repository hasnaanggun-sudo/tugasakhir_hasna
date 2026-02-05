<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'
import DefaultLayout from '@/layout/DefaultLayout.vue'

const route = useRoute()

const layout = computed(() => {
  return route.meta?.layout || DefaultLayout
})
</script>

<template>
  <div id="app">
    <component :is="layout">
      <RouterView :key="$route.fullPath" />
    </component>
  </div>
</template>
