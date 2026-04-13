<script setup lang="ts">
import type { Barber } from '@/types/booking'
import { barbers } from '@/data/barbers'

defineProps<{
  selected: Barber | null
}>()

const emit = defineEmits<{
  select: [barber: Barber]
}>()
</script>

<template>
  <div>
    <h2 class="font-heading mb-2 text-2xl text-secondary sm:text-3xl">Pick Your Barber</h2>
    <p class="mb-6 text-text-secondary">Who's got you today?</p>

    <div class="grid gap-4 sm:grid-cols-2">
      <button
        v-for="barber in barbers"
        :key="barber.id"
        class="group relative flex items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-200"
        :class="
          selected?.id === barber.id
            ? 'border-accent bg-accent/10 shadow-lg shadow-accent/10'
            : 'border-border bg-surface-card hover:border-border-hover hover:bg-surface-light'
        "
        @click="emit('select', barber)"
      >
        <!-- Selected indicator -->
        <div
          v-if="selected?.id === barber.id"
          class="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent"
        >
          <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <!-- Avatar -->
        <div class="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-surface-light text-2xl">
          {{ barber.avatar }}
        </div>

        <!-- Info -->
        <div class="min-w-0 flex-1">
          <h3 class="text-lg font-semibold text-secondary">{{ barber.name }}</h3>
          <p class="text-sm text-text-secondary">{{ barber.title }}</p>
          <div class="mt-1 flex items-center gap-1.5">
            <span class="text-sm font-medium text-accent">★ {{ barber.rating }}</span>
            <span class="text-xs text-text-muted">({{ barber.reviewCount }} reviews)</span>
          </div>
        </div>
      </button>
    </div>
  </div>
</template>
