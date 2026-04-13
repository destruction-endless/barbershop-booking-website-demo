<script setup lang="ts">
import type { Service } from '@/types/booking'
import { services } from '@/data/services'

defineProps<{
  selected: Service | null
}>()

const emit = defineEmits<{
  select: [service: Service]
}>()
</script>

<template>
  <div>
    <h2 class="font-heading mb-2 text-2xl text-secondary sm:text-3xl">Choose Your Service</h2>
    <p class="mb-6 text-text-secondary">What are we doing today?</p>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="service in services"
        :key="service.id"
        class="group relative rounded-2xl border p-5 text-left transition-all duration-200"
        :class="
          selected?.id === service.id
            ? 'border-accent bg-accent/10 shadow-lg shadow-accent/10'
            : 'border-border bg-surface-card hover:border-border-hover hover:bg-surface-light'
        "
        @click="emit('select', service)"
      >
        <!-- Selected indicator -->
        <div
          v-if="selected?.id === service.id"
          class="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent"
        >
          <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <span class="text-3xl">{{ service.icon }}</span>
        <h3 class="mt-3 text-lg font-semibold text-secondary">{{ service.name }}</h3>
        <p class="mt-1 text-sm leading-relaxed text-text-secondary">{{ service.description }}</p>
        <div class="mt-3 flex items-center gap-3">
          <span class="text-lg font-bold text-accent">${{ service.price }}</span>
          <span class="text-sm text-text-muted">·</span>
          <span class="text-sm text-text-muted">{{ service.duration }} min</span>
        </div>
      </button>
    </div>
  </div>
</template>
