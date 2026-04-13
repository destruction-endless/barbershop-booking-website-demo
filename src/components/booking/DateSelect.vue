<script setup lang="ts">
import { computed } from 'vue'

defineProps<{
  selected: string | null
}>()

const emit = defineEmits<{
  select: [date: string]
}>()

const dates = computed(() => {
  const result: { value: string; dayName: string; dayNum: number; month: string }[] = []
  const today = new Date()

  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)

    const value = d.toISOString().split('T')[0]
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' })
    const dayNum = d.getDate()
    const month = d.toLocaleDateString('en-US', { month: 'short' })

    result.push({ value, dayName, dayNum, month })
  }

  return result
})
</script>

<template>
  <div>
    <h2 class="font-heading mb-2 text-2xl text-secondary sm:text-3xl">Select a Date</h2>
    <p class="mb-6 text-text-secondary">When do you want to come in?</p>

    <div class="grid grid-cols-4 gap-3 sm:grid-cols-7">
      <button
        v-for="date in dates"
        :key="date.value"
        class="flex flex-col items-center rounded-xl border px-3 py-3 transition-all duration-200"
        :class="
          selected === date.value
            ? 'border-accent bg-accent/10 shadow-lg shadow-accent/10'
            : 'border-border bg-surface-card hover:border-border-hover hover:bg-surface-light'
        "
        @click="emit('select', date.value)"
      >
        <span
          class="text-xs font-medium uppercase"
          :class="selected === date.value ? 'text-accent' : 'text-text-muted'"
        >
          {{ date.dayName }}
        </span>
        <span
          class="mt-1 text-xl font-bold"
          :class="selected === date.value ? 'text-secondary' : 'text-text-primary'"
        >
          {{ date.dayNum }}
        </span>
        <span
          class="text-xs"
          :class="selected === date.value ? 'text-accent' : 'text-text-muted'"
        >
          {{ date.month }}
        </span>
      </button>
    </div>
  </div>
</template>
