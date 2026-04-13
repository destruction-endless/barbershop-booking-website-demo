<script setup lang="ts">
import type { BookingState } from '@/types/booking'

defineProps<{
  state: BookingState
}>()

defineEmits<{
  confirm: []
}>()

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}
</script>

<template>
  <div class="mx-auto max-w-md">
    <div class="rounded-2xl border border-accent/30 bg-surface-card p-6 shadow-xl shadow-accent/5">
      <div class="mb-6 text-center">
        <div class="mb-3 text-4xl">🎉</div>
        <h2 class="font-heading text-2xl text-secondary sm:text-3xl">Booking Summary</h2>
        <p class="mt-1 text-sm text-text-secondary">Review your appointment</p>
      </div>

      <div class="space-y-4">
        <!-- Service -->
        <div class="flex items-center gap-3 rounded-xl bg-surface-light p-4">
          <span class="text-2xl">{{ state.service?.icon }}</span>
          <div>
            <p class="text-sm text-text-muted">Service</p>
            <p class="font-semibold text-secondary">{{ state.service?.name }}</p>
          </div>
          <span class="ml-auto text-lg font-bold text-accent">${{ state.service?.price }}</span>
        </div>

        <!-- Barber -->
        <div class="flex items-center gap-3 rounded-xl bg-surface-light p-4">
          <span class="text-2xl">{{ state.barber?.avatar }}</span>
          <div>
            <p class="text-sm text-text-muted">Barber</p>
            <p class="font-semibold text-secondary">{{ state.barber?.name }}</p>
          </div>
        </div>

        <!-- Date & Time -->
        <div class="flex items-center gap-3 rounded-xl bg-surface-light p-4">
          <span class="text-2xl">📅</span>
          <div>
            <p class="text-sm text-text-muted">Date & Time</p>
            <p class="font-semibold text-secondary">
              {{ state.date ? formatDate(state.date) : '' }}
            </p>
            <p class="text-sm text-accent">{{ state.time ? formatTime(state.time) : '' }}</p>
          </div>
        </div>
      </div>

      <button
        class="mt-6 w-full rounded-full bg-accent py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 active:scale-[0.98]"
        @click="$emit('confirm')"
      >
        Confirm Booking
      </button>
    </div>
  </div>
</template>
