import { useEffect, useState } from 'react'
import { openingHours } from '../data/content'

export type OpenStatus = {
  isOpen: boolean
  todayIndex: number
  label: string
  detail: string
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const todayIndex = now.getDay()
  const today = openingHours[todayIndex]
  const minutes = now.getHours() * 60 + now.getMinutes()

  if (today.open && today.close) {
    const open = toMinutes(today.open)
    const close = toMinutes(today.close)
    if (minutes >= open && minutes < close) {
      return { isOpen: true, todayIndex, label: 'Jetzt geöffnet', detail: `bis ${today.close} Uhr` }
    }
    if (minutes < open) {
      return { isOpen: false, todayIndex, label: 'Noch geschlossen', detail: `öffnet um ${today.open} Uhr` }
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const next = openingHours[(todayIndex + offset) % 7]
    if (next.open) {
      const when = offset === 1 ? 'morgen' : next.label
      return { isOpen: false, todayIndex, label: 'Geschlossen', detail: `öffnet ${when} um ${next.open} Uhr` }
    }
  }
  return { isOpen: false, todayIndex, label: 'Geschlossen', detail: '' }
}

export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(() => getOpenStatus())

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  return status
}
