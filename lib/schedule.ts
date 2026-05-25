export interface ScheduleEntry {
  time: string
  cls: string
  lvl: string
  coach: string
}

export const SCHEDULE: ScheduleEntry[][] = [
  [
    { time: '06:00 AM', cls: 'Muay Thai', lvl: 'All Levels', coach: 'Coach Mig' },
    { time: '08:00 AM', cls: 'Boxing', lvl: 'All Levels', coach: 'Coach Rico' },
    { time: '05:00 PM', cls: 'Boxing', lvl: 'Beginner', coach: 'Coach Rico' },
    { time: '06:30 PM', cls: 'Muay Thai', lvl: 'Intermediate', coach: 'Coach Mig' },
    { time: '07:30 PM', cls: 'Strength & Conditioning', lvl: 'All Levels', coach: 'Coach JP' },
  ],
  [
    { time: '06:00 AM', cls: 'Boxing', lvl: 'All Levels', coach: 'Coach Rico' },
    { time: '05:00 PM', cls: 'Muay Thai', lvl: 'All Levels', coach: 'Coach Mig' },
    { time: '06:30 PM', cls: 'Sparring · Boxing', lvl: 'Advanced', coach: 'Coach Rico' },
    { time: '07:30 PM', cls: 'HIIT Conditioning', lvl: 'All Levels', coach: 'Coach JP' },
  ],
  [
    { time: '06:00 AM', cls: 'Muay Thai', lvl: 'All Levels', coach: 'Coach Mig' },
    { time: '08:00 AM', cls: 'Boxing', lvl: 'Beginner', coach: 'Coach Rico' },
    { time: '05:00 PM', cls: 'Boxing', lvl: 'All Levels', coach: 'Coach Rico' },
    { time: '06:30 PM', cls: 'Muay Thai · Technical', lvl: 'Intermediate', coach: 'Coach Mig' },
    { time: '07:30 PM', cls: 'Strength & Conditioning', lvl: 'All Levels', coach: 'Coach JP' },
  ],
  [
    { time: '06:00 AM', cls: 'Boxing', lvl: 'All Levels', coach: 'Coach Rico' },
    { time: '05:00 PM', cls: 'Muay Thai', lvl: 'Beginner', coach: 'Coach Mig' },
    { time: '06:30 PM', cls: 'Sparring · Muay Thai', lvl: 'Advanced', coach: 'Coach Mig' },
    { time: '07:30 PM', cls: 'HIIT Conditioning', lvl: 'All Levels', coach: 'Coach JP' },
  ],
  [
    { time: '06:00 AM', cls: 'Muay Thai', lvl: 'All Levels', coach: 'Coach Mig' },
    { time: '08:00 AM', cls: 'Boxing', lvl: 'All Levels', coach: 'Coach Rico' },
    { time: '05:00 PM', cls: 'Boxing', lvl: 'Intermediate', coach: 'Coach Rico' },
    { time: '06:30 PM', cls: 'Muay Thai · Clinch', lvl: 'Intermediate', coach: 'Coach Mig' },
    { time: '07:30 PM', cls: 'Open Mat', lvl: 'All Levels', coach: 'Coaches' },
  ],
  [
    { time: '08:00 AM', cls: 'Boxing Fundamentals', lvl: 'Beginner', coach: 'Coach Rico' },
    { time: '09:30 AM', cls: 'Muay Thai Fundamentals', lvl: 'Beginner', coach: 'Coach Mig' },
    { time: '11:00 AM', cls: 'Sparring · Open', lvl: 'Advanced', coach: 'Coaches' },
    { time: '03:00 PM', cls: 'Personal Training', lvl: 'By Booking', coach: 'Coach Choice' },
  ],
  [
    { time: '09:00 AM', cls: 'Open Bag Work', lvl: 'All Levels', coach: 'Coach JP' },
    { time: '10:30 AM', cls: 'Conditioning Class', lvl: 'All Levels', coach: 'Coach JP' },
    { time: '01:00 PM', cls: 'Private Sessions', lvl: 'By Booking', coach: 'Coach Choice' },
  ],
]

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function getWeekDays() {
  const now = new Date()
  const jsDay = now.getDay() // 0 = Sun
  const monday = new Date(now)
  monday.setDate(now.getDate() - (jsDay === 0 ? 6 : jsDay - 1))

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return {
      name: DAY_NAMES[i],
      date: d.getDate(),
    }
  })
}

export function getTodayIndex() {
  const jsDay = new Date().getDay() // 0 = Sun
  return jsDay === 0 ? 6 : jsDay - 1
}
