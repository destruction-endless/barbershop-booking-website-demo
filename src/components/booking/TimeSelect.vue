<script setup lang="ts">
import { computed } from 'vue'
import { generateTimeSlots } from '@/data/timeSlots'

const props = defineProps<{
  date: string
  selected: string | null
}>()

const emit = defineEmits<{
  select: [time: string]
}>()

const slots = computed(() => generateTimeSlots(props.date))

function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}
</script>

<template>
  <div>
    <h2 class="font-heading mb-2 text-2xl text-secondary sm:text-3xl">Pick a Time</h2>
    <p class="mb-6 text-text-secondary">Choose an available time slot.</p>

    <div class="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
      <button
        v-for="slot in slots"
        :key="slot.time"
        :disabled="!slot.available"
        class="rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200"
        :class="
          !slot.available
            ? 'cursor-not-allowed border-border/50 bg-surface-dark text-text-muted/40 line-through'
            : selected === slot.time
              ? 'border-accent bg-accent/10 text-secondary shadow-lg shadow-accent/10'
              : 'border-border bg-surface-card text-text-secondary hover:border-border-hover hover:bg-surface-light hover:text-secondary'
        "
        @click="slot.available && emit('select', slot.time)"
      >
        {{ formatTime(slot.time) }}
      </button>
    </div>
  </div>
</template>
