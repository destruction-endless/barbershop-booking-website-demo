import { reactive, computed } from 'vue'
import type { BookingState, Service, Barber, BookingStep } from '@/types/booking'

const state = reactive<BookingState>({
  currentStep: 1,
  service: null,
  barber: null,
  date: null,
  time: null,
})

export function useBooking() {
  const canProceed = computed(() => {
    switch (state.currentStep) {
      case 1: return state.service !== null
      case 2: return state.barber !== null
      case 3: return state.date !== null
      case 4: return state.time !== null
      default: return false
    }
  })

  const isComplete = computed(() =>
    state.service !== null &&
    state.barber !== null &&
    state.date !== null &&
    state.time !== null
  )

  function selectService(service: Service) {
    state.service = service
  }

  function selectBarber(barber: Barber) {
    state.barber = barber
  }

  function selectDate(date: string) {
    state.date = date
    state.time = null
  }

  function selectTime(time: string) {
    state.time = time
  }

  function goToStep(step: BookingStep) {
    state.currentStep = step
  }

  function nextStep() {
    if (state.currentStep < 4 && canProceed.value) {
      state.currentStep++
    }
  }

  function prevStep() {
    if (state.currentStep > 1) {
      state.currentStep--
    }
  }

  function reset() {
    state.currentStep = 1
    state.service = null
    state.barber = null
    state.date = null
    state.time = null
  }

  return {
    state,
    canProceed,
    isComplete,
    selectService,
    selectBarber,
    selectDate,
    selectTime,
    goToStep,
    nextStep,
    prevStep,
    reset,
  }
}
