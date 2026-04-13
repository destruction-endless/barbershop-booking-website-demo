<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBooking } from '@/composables/useBooking'
import { useSeo } from '@/composables/useSeo'
import StepIndicator from '@/components/booking/StepIndicator.vue'
import ServiceSelect from '@/components/booking/ServiceSelect.vue'
import BarberSelect from '@/components/booking/BarberSelect.vue'
import DateSelect from '@/components/booking/DateSelect.vue'
import TimeSelect from '@/components/booking/TimeSelect.vue'
import BookingSummary from '@/components/booking/BookingSummary.vue'

useSeo({
  title: 'Book Now',
  description: 'Book your ASBAD barbershop appointment in four simple steps.',
  canonicalPath: '/booking',
})

const router = useRouter()
const {
  state,
  canProceed,
  isComplete,
  selectService,
  selectBarber,
  selectDate,
  selectTime,
  nextStep,
  prevStep,
  reset,
} = useBooking()

const steps = ['Service', 'Barber', 'Date', 'Time']
const confirmed = ref(false)

const showSummary = computed(() => state.currentStep === 4 && isComplete.value)

function handleConfirm() {
  confirmed.value = true
}

function handleBookAnother() {
  confirmed.value = false
  reset()
}

function handleGoHome() {
  confirmed.value = false
  reset()
  router.push('/')
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
    <!-- Confirmed state -->
    <div v-if="confirmed" class="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div class="mb-6 text-6xl">✅</div>
      <h1 class="font-heading text-3xl text-secondary sm:text-4xl">YOU'RE ALL SET!</h1>
      <p class="mt-3 max-w-md text-text-secondary">
        Your appointment has been booked.
        We'll see you {{ state.date }} at {{ state.time }}.
      </p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          class="rounded-full bg-accent px-8 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover"
          @click="handleBookAnother"
        >
          Book Another
        </button>
        <button
          class="rounded-full border border-border px-8 py-3 text-sm font-medium text-text-secondary transition-all hover:border-border-hover hover:text-secondary"
          @click="handleGoHome"
        >
          Back to Home
        </button>
      </div>
    </div>

    <!-- Booking flow -->
    <template v-else>
      <div class="mb-8">
        <h1 class="font-heading text-3xl text-secondary sm:text-4xl">BOOK YOUR CUT</h1>
        <p class="mt-2 text-text-secondary">Four steps to your next fresh look.</p>
      </div>

      <StepIndicator :current-step="state.currentStep" :steps="steps" />

      <!-- Step content with transition -->
      <div class="mt-8">
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-4"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-4"
        >
          <!-- Step 1: Service -->
          <ServiceSelect
            v-if="state.currentStep === 1"
            :selected="state.service"
            @select="selectService"
          />

          <!-- Step 2: Barber -->
          <BarberSelect
            v-else-if="state.currentStep === 2"
            :selected="state.barber"
            @select="selectBarber"
          />

          <!-- Step 3: Date -->
          <DateSelect
            v-else-if="state.currentStep === 3"
            :selected="state.date"
            @select="selectDate"
          />

          <!-- Step 4: Time / Summary -->
          <div v-else-if="state.currentStep === 4">
            <BookingSummary
              v-if="showSummary"
              :state="state"
              @confirm="handleConfirm"
            />
            <TimeSelect
              v-else-if="state.date"
              :date="state.date"
              :selected="state.time"
              @select="selectTime"
            />
          </div>
        </Transition>
      </div>

      <!-- Navigation buttons -->
      <div class="mt-10 flex items-center justify-between">
        <button
          v-if="state.currentStep > 1"
          class="flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium text-text-secondary transition-all hover:border-border-hover hover:text-secondary"
          @click="prevStep"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Back
        </button>
        <div v-else />

        <button
          v-if="state.currentStep < 4 || !isComplete"
          :disabled="!canProceed"
          class="flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all"
          :class="
            canProceed
              ? 'bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 active:scale-[0.98]'
              : 'cursor-not-allowed bg-surface-card text-text-muted'
          "
          @click="nextStep"
        >
          Next
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </template>
  </div>
</template>
