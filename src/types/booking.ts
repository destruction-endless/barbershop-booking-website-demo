export interface Service {
  id: string
  name: string
  description: string
  duration: number
  price: number
  icon: string
}

export interface Barber {
  id: string
  name: string
  title: string
  avatar: string
  rating: number
  reviewCount: number
}

export interface TimeSlot {
  time: string
  available: boolean
}

export interface BookingState {
  currentStep: number
  service: Service | null
  barber: Barber | null
  date: string | null
  time: string | null
}

export type BookingStep = 1 | 2 | 3 | 4
