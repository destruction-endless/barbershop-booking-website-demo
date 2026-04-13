import type { Service } from '@/types/booking'

export const services: Service[] = [
  {
    id: 'classic-cut',
    name: 'Classic Cut',
    description: 'Traditional cut with clippers and scissors, styled to perfection.',
    duration: 30,
    price: 35,
    icon: '✂️',
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    description: 'Sharp skin fade blended seamlessly from zero to your desired length.',
    duration: 40,
    price: 40,
    icon: '💈',
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    description: 'Precision beard shaping with hot towel and balm finish.',
    duration: 20,
    price: 25,
    icon: '🧔',
  },
  {
    id: 'cut-and-beard',
    name: 'Cut & Beard',
    description: 'Full haircut plus beard trim — the complete refresh.',
    duration: 50,
    price: 55,
    icon: '👑',
  },
  {
    id: 'lineup',
    name: 'Lineup / Edge Up',
    description: 'Clean edges and sharp lineup around your hairline and temples.',
    duration: 15,
    price: 20,
    icon: '📐',
  },
  {
    id: 'buzz-cut',
    name: 'Buzz Cut',
    description: 'Even all-over clip at your chosen guard length.',
    duration: 20,
    price: 25,
    icon: '⚡',
  },
]
