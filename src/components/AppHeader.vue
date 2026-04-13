<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { ref } from 'vue'

const route = useRoute()
const mobileMenuOpen = ref(false)

function toggleMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border bg-surface-dark/90 backdrop-blur-md">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <!-- Logo -->
      <RouterLink to="/" class="font-heading text-2xl tracking-wide text-secondary" @click="closeMenu">
        ASBAD
      </RouterLink>

      <!-- Desktop Nav -->
      <div class="hidden items-center gap-8 md:flex">
        <RouterLink
          to="/"
          class="text-sm font-medium transition-colors"
          :class="route.path === '/' ? 'text-accent' : 'text-text-secondary hover:text-secondary'"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/booking"
          class="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
        >
          Book Now
        </RouterLink>
      </div>

      <!-- Mobile Menu Button -->
      <button
        class="flex items-center justify-center md:hidden"
        aria-label="Toggle menu"
        @click="toggleMenu"
      >
        <svg v-if="!mobileMenuOpen" class="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="border-t border-border bg-surface-dark px-4 pb-4 pt-2 md:hidden">
        <RouterLink
          to="/"
          class="block py-3 text-sm font-medium"
          :class="route.path === '/' ? 'text-accent' : 'text-text-secondary'"
          @click="closeMenu"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/booking"
          class="mt-2 block rounded-full bg-accent px-6 py-2.5 text-center text-sm font-semibold text-white"
          @click="closeMenu"
        >
          Book Now
        </RouterLink>
      </div>
    </Transition>
  </header>
</template>
