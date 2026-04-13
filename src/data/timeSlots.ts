import type { TimeSlot } from '@/types/booking'

export function generateTimeSlots(date: string): TimeSlot[] {
  const slots: TimeSlot[] = []
  const now = new Date()
  const selected = new Date(date)
  const isToday = selected.toDateString() === now.toDateString()

  for (let hour = 9; hour <= 18; hour++) {
    for (const minute of [0, 30]) {
      if (hour === 18 && minute === 30) continue

      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      let available = true

      if (isToday) {
        const slotTime = new Date(selected)
        slotTime.setHours(hour, minute, 0, 0)
        available = slotTime > now
      }

      // Simulate some unavailable slots
      const hash = (date.charCodeAt(date.length - 1) + hour * 60 + minute) % 7
      if (hash === 0 || hash === 3) {
        available = false
      }

      slots.push({ time, available })
    }
  }

  return slots
}
