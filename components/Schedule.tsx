'use client'

import { useState } from 'react'
import { SCHEDULE, getWeekDays, getTodayIndex } from '@/lib/schedule'

export default function Schedule() {
  const weekDays = getWeekDays()
  const [activeDay, setActiveDay] = useState(getTodayIndex())

  return (
    <section className="schedule" id="schedule">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: '18px' }}>/ Class Schedule</div>
            <h2 className="sec-title h-display">This <span className="red">Week</span></h2>
          </div>
          <p className="sub">
            Drop in to any class — first session is on us. Schedule is updated weekly.
            Bring water, hand wraps, and an open mind.
          </p>
        </div>
        <div className="schedule-wrap">
          <div className="sched-days">
            {weekDays.map((day, i) => (
              <div
                key={i}
                className={`sched-day${activeDay === i ? ' active' : ''}`}
                onClick={() => setActiveDay(i)}
              >
                {day.name}
                <small>{day.date}</small>
              </div>
            ))}
          </div>
          <div>
            {SCHEDULE[activeDay].map((row, i) => (
              <div className="sched-row" key={i}>
                <div className="time">{row.time}</div>
                <div className="cls">{row.cls}</div>
                <div className="lvl">{row.lvl}</div>
                <div className="coach">{row.coach}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '42px' }}>
          <a href="#contact" className="btn btn-ghost">
            View Full Schedule <span className="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
