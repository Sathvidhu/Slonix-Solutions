import { useRef, useState } from 'react'
import { meetingDateInZone, meetingRangeInIndia, meetingSlots, meetingZones } from '../meetingTime'

const dateLabel = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })
const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' })
const dayLabel = new Intl.DateTimeFormat('en', { dateStyle: 'full' })
const pad = value => String(value).padStart(2, '0')
const dateValue = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const preferredZones = new Set(meetingZones.map(([zone]) => zone))
const otherZones = (Intl.supportedValuesOf?.('timeZone') ?? []).filter(zone => !preferredZones.has(zone) && zone !== 'Asia/Calcutta')

function CalendarIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M7.5 3.5v4m9-4v4m-13 3h17m-12 4h1m4 0h1m-6 3h1"/>
  </svg>
}

export default function MeetingPicker({ date, time, zone, onDateChange, onTimeChange, onZoneChange, error }) {
  const dialog = useRef(null)
  const [month, setMonth] = useState(() => new Date())
  const [now, setNow] = useState(() => Date.now())
  const today = meetingDateInZone(zone, now)
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const dayCount = new Date(year, monthIndex + 1, 0).getDate()
  const slots = meetingSlots(date, zone, now)

  function openCalendar() {
    const current = Date.now()
    setNow(current)
    setMonth(new Date(`${date || meetingDateInZone(zone, current)}T00:00`))
    dialog.current.showModal()
  }

  return <fieldset className="enquiry-meeting" aria-describedby={error ? 'meeting-error' : undefined}>
    <legend>Book a Meeting</legend>
    <div className="form-row meeting-fields">
      <div>
        <span id="meeting-date-label" className="meeting-label">Date <span aria-hidden="true">*</span></span>
        <button type="button" className="meeting-trigger" aria-haspopup="dialog" aria-labelledby="meeting-date-label meeting-date-value" onClick={openCalendar}>
          <span id="meeting-date-value">{date ? dateLabel.format(new Date(`${date}T00:00`)) : 'Select a Date'}</span><CalendarIcon/>
        </button>
      </div>
      <label>Time Zone <span>*</span>
        <select className="enquiry-service" value={zone} required onChange={event => {
          setNow(Date.now())
          onZoneChange(event.target.value)
        }}>
          {meetingZones.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          {!preferredZones.has(zone) && !otherZones.includes(zone) && <option value={zone}>{zone.replaceAll('_', ' ')}</option>}
          {otherZones.length > 0 && <optgroup label="Other Time Zones">
            {otherZones.map(value => <option key={value} value={value}>{value.replaceAll('_', ' ')}</option>)}
          </optgroup>}
        </select>
      </label>
      <label>Time <span>*</span>
        <select id="meeting-slot" className="enquiry-service" value={time} disabled={!slots.length} required onChange={event => onTimeChange(event.target.value)}>
          <option value="" disabled>{date ? (slots.length ? 'Select a Time Slot' : 'No Times Left') : 'Select a Date First'}</option>
          {slots.map(slot => <option key={slot.timestamp} value={slot.timestamp}>{slot.label}</option>)}
        </select>
      </label>
    </div>
    {time && <p className="meeting-india" aria-live="polite"><strong>India Time</strong> {meetingRangeInIndia(Number(time))}</p>}
    {date && !slots.length && <p className="meeting-india" role="status">Choose another date for a future time slot.</p>}
    {error && <p id="meeting-error" role="alert">{error}</p>}
    <dialog className="meeting-dialog" ref={dialog} aria-labelledby="meeting-picker-title">
      <div className="meeting-dialog-heading">
        <h3 id="meeting-picker-title">Select a Date</h3>
        <button className="meeting-icon-button" type="button" aria-label="Close Picker" onClick={() => dialog.current.close()}>×</button>
      </div>
        <div className="meeting-month">
          <button className="meeting-icon-button" type="button" aria-label="Previous Month" disabled={dateValue(new Date(year, monthIndex, dayCount)) <= today} onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}>‹</button>
          <strong aria-live="polite">{monthLabel.format(month)}</strong>
          <button className="meeting-icon-button" type="button" aria-label="Next Month" onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}>›</button>
        </div>
        <div className="meeting-calendar">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => <span key={day} aria-hidden="true">{day}</span>)}
          {Array.from({ length: firstDay }, (_, index) => <span key={`blank-${index}`} aria-hidden="true"/>)}
          {Array.from({ length: dayCount }, (_, index) => {
            const day = new Date(year, monthIndex, index + 1)
            const value = dateValue(day)
            return <button key={value} type="button" disabled={value < today} aria-current={value === today ? 'date' : undefined} aria-pressed={date === value} aria-label={dayLabel.format(day)} onClick={() => {
              setNow(Date.now())
              onDateChange(value)
              dialog.current.close()
            }}>{day.getDate()}</button>
          })}
        </div>
    </dialog>
  </fieldset>
}
