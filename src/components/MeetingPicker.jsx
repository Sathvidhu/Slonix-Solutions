import { useRef, useState } from 'react'

const dateLabel = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })
const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' })
const dayLabel = new Intl.DateTimeFormat('en', { dateStyle: 'full' })
const pad = value => String(value).padStart(2, '0')
const dateValue = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
const hours = Array.from({ length: 12 }, (_, index) => index + 1)
const minutes = Array.from({ length: 60 }, (_, index) => pad(index))

function PickerIcon({ time }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {time
      ? <><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></>
      : <><rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M7.5 3.5v4m9-4v4m-13 3h17m-12 4h1m4 0h1m-6 3h1"/></>}
  </svg>
}

export default function MeetingPicker({ date, time, onDateChange, onTimeChange, error }) {
  const dialog = useRef(null)
  const [panel, setPanel] = useState('date')
  const [month, setMonth] = useState(() => new Date())
  const [clock, setClock] = useState({ hour: 9, minute: '00', period: 'AM' })
  const [today, setToday] = useState(() => dateValue(new Date()))
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const dayCount = new Date(year, monthIndex + 1, 0).getDate()
  const [hour, minute] = time.split(':').map(Number)

  function open(nextPanel) {
    const now = new Date()
    setPanel(nextPanel)
    setToday(dateValue(now))
    setMonth(date ? new Date(`${date}T00:00`) : now)
    setClock(time
      ? { hour: hour % 12 || 12, minute: pad(minute), period: hour < 12 ? 'AM' : 'PM' }
      : { hour: 9, minute: '00', period: 'AM' })
    dialog.current.showModal()
  }

  function saveTime() {
    const hour24 = Number(clock.hour) % 12 + (clock.period === 'PM' ? 12 : 0)
    onTimeChange(`${pad(hour24)}:${clock.minute}`)
    dialog.current.close()
  }

  return <fieldset className="enquiry-meeting" aria-describedby={error ? 'meeting-error' : undefined}>
    <legend>Book a Meeting</legend>
    <div className="form-row meeting-fields">
      <div>
        <span id="meeting-date-label" className="meeting-label">Date <span aria-hidden="true">*</span></span>
        <button type="button" className="meeting-trigger" aria-haspopup="dialog" aria-labelledby="meeting-date-label meeting-date-value" onClick={() => open('date')}>
          <span id="meeting-date-value">{date ? dateLabel.format(new Date(`${date}T00:00`)) : 'Select a Date'}</span><PickerIcon/>
        </button>
      </div>
      <div>
        <span id="meeting-time-label" className="meeting-label">Time <span aria-hidden="true">*</span></span>
        <button type="button" className="meeting-trigger" aria-haspopup="dialog" aria-labelledby="meeting-time-label meeting-time-value" onClick={() => open('time')}>
          <span id="meeting-time-value">{time ? `${hour % 12 || 12}:${pad(minute)} ${hour < 12 ? 'AM' : 'PM'}` : 'Select a Time'}</span><PickerIcon time/>
        </button>
      </div>
    </div>
    {error && <p id="meeting-error" role="alert">{error}</p>}
    <dialog className="meeting-dialog" ref={dialog} aria-labelledby="meeting-picker-title">
      <div className="meeting-dialog-heading">
        <h3 id="meeting-picker-title">{panel === 'date' ? 'Select a Date' : 'Select a Time'}</h3>
        <button className="meeting-icon-button" type="button" aria-label="Close Picker" onClick={() => dialog.current.close()}>×</button>
      </div>
      {panel === 'date' ? <>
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
              onDateChange(value)
              dialog.current.close()
            }}>{day.getDate()}</button>
          })}
        </div>
      </> : <>
        <p className="meeting-time-note">Choose a Time in Your Local Time Zone.</p>
        <div className="meeting-clock">
          <label>Hour<select value={clock.hour} onChange={event => setClock({ ...clock, hour: event.target.value })}>{hours.map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Minute<select value={clock.minute} onChange={event => setClock({ ...clock, minute: event.target.value })}>{minutes.map(value => <option key={value}>{value}</option>)}</select></label>
          <div className="meeting-period" role="group" aria-label="AM or PM">
            {['AM', 'PM'].map(period => <button key={period} type="button" aria-pressed={clock.period === period} onClick={() => setClock({ ...clock, period })}>{period}</button>)}
          </div>
        </div>
        <button className="meeting-save" type="button" onClick={saveTime}>Set Time</button>
      </>}
    </dialog>
  </fieldset>
}
