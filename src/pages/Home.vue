<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useSeo } from '@/composables/useSeo'

useSeo({
  title: 'Home',
  description: 'ASBAD — Premium barber booking. Book your next fresh cut in seconds.',
  canonicalPath: '/',
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
      <!-- Background gradient effects -->
      <div class="pointer-events-none absolute inset-0">
        <div class="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div class="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div class="relative z-10 mx-auto max-w-3xl">
        <!-- Badge -->
        <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-card px-4 py-1.5">
          <span class="h-2 w-2 rounded-full bg-accent" />
          <span class="text-xs font-medium text-text-secondary">Premium Barbershop</span>
        </div>

        <!-- Heading -->
        <h1 class="font-heading text-5xl leading-tight text-secondary sm:text-6xl md:text-7xl">
          YOUR CUT.<br />
          <span class="text-accent">YOUR STYLE.</span>
        </h1>

        <p class="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-text-secondary">
          Premium cuts, clean fades, and sharp lineups.
          Book your appointment in seconds with ASBAD.
        </p>

        <!-- CTA Buttons -->
        <div class="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <RouterLink
            to="/booking"
            class="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 active:scale-[0.98]"
          >
            Book Now
            <svg class="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </RouterLink>

          <a
            href="#services"
            class="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-medium text-text-secondary transition-all hover:border-border-hover hover:text-secondary"
          >
            View Services
          </a>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="h-5 w-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>

    <!-- Services Preview -->
    <section id="services" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div class="mb-12 text-center">
        <h2 class="font-heading text-3xl text-secondary sm:text-4xl">WHAT WE OFFER</h2>
        <p class="mt-3 text-text-secondary">Expert cuts for every style and occasion.</p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in highlights"
          :key="item.icon"
          class="group rounded-2xl border border-border bg-surface-card p-6 transition-all hover:border-border-hover hover:shadow-xl hover:shadow-black/20"
        >
          <span class="text-3xl">{{ item.icon }}</span>
          <h3 class="mt-4 text-lg font-semibold text-secondary">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-text-secondary">{{ item.desc }}</p>
        </div>
      </div>

      <div class="mt-12 text-center">
        <RouterLink
          to="/booking"
          class="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30"
        >
          Book Your Appointment
        </RouterLink>
      </div>
    </section>

    <!-- Trust section -->
    <section class="border-t border-border bg-surface-medium py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid gap-8 text-center sm:grid-cols-3">
          <div>
            <p class="font-heading text-4xl text-accent">5K+</p>
            <p class="mt-1 text-sm text-text-secondary">Happy Clients</p>
          </div>
          <div>
            <p class="font-heading text-4xl text-accent">4.9★</p>
            <p class="mt-1 text-sm text-text-secondary">Average Rating</p>
          </div>
          <div>
            <p class="font-heading text-4xl text-accent">8+</p>
            <p class="mt-1 text-sm text-text-secondary">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
const highlights = [
  {
    icon: '✂️',
    title: 'Precision Cuts',
    desc: 'From classic to modern styles — every cut is tailored to your face shape and personal style.',
  },
  {
    icon: '💈',
    title: 'Clean Fades',
    desc: 'Skin fades, taper fades, drop fades — blended with surgical precision every time.',
  },
  {
    icon: '🧔',
    title: 'Beard Sculpting',
    desc: 'Hot towel service with precision trimming and luxury balm finish.',
  },
  {
    icon: '⚡',
    title: 'Quick Booking',
    desc: 'Book your appointment in under 60 seconds. No calls, no waiting.',
  },
  {
    icon: '👑',
    title: 'Premium Experience',
    desc: 'Premium products, comfortable seating, and a vibe that makes you feel like royalty.',
  },
  {
    icon: '📐',
    title: 'Sharp Lineups',
    desc: 'Crisp edges and clean lines that stay fresh for weeks.',
  },
]
</script>
