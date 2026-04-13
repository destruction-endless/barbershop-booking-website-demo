<script setup lang="ts">
defineProps<{
  currentStep: number
  steps: string[]
}>()
</script>

<template>
  <div class="mb-8">
    <!-- Step labels -->
    <div class="flex items-center justify-between">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="flex flex-1 flex-col items-center"
      >
        <!-- Circle -->
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300"
          :class="
            index + 1 < currentStep
              ? 'bg-accent text-white shadow-lg shadow-accent/30'
              : index + 1 === currentStep
                ? 'bg-accent text-white shadow-lg shadow-accent/30 ring-4 ring-accent/20'
                : 'bg-surface-card text-text-muted border border-border'
          "
        >
          <svg
            v-if="index + 1 < currentStep"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span v-else>{{ index + 1 }}</span>
        </div>

        <!-- Label -->
        <span
          class="mt-2 text-xs font-medium sm:text-sm"
          :class="
            index + 1 <= currentStep ? 'text-secondary' : 'text-text-muted'
          "
        >
          {{ step }}
        </span>
      </div>
    </div>

    <!-- Progress bar -->
    <div class="mt-4 h-1 w-full overflow-hidden rounded-full bg-surface-card">
      <div
        class="h-full rounded-full bg-accent transition-all duration-500 ease-out"
        :style="{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }"
      />
    </div>
  </div>
</template>
