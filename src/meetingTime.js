const hourMs = 3_600_000
const indiaZone = 'Asia/Kolkata'

export const meetingZones = [
  [indiaZone, 'India (IST)'],
  ['America/New_York', 'US & Canada Eastern'],
  ['America/Chicago', 'US & Canada Central'],
  ['America/Denver', 'US & Canada Mountain'],
  ['America/Phoenix', 'US Arizona'],
  ['America/Los_Angeles', 'US & Canada Pacific'],
  ['America/Anchorage', 'US Alaska'],
  ['Pacific/Honolulu', 'US Hawaii'],
  ['Europe/London', 'United Kingdom'],
  ['Europe/Paris', 'Central Europe'],
  ['Asia/Dubai', 'United Arab Emirates'],
  ['Asia/Singapore', 'Singapore'],
  ['Australia/Sydney', 'Australia Eastern'],
  ['Pacific/Auckland', 'New Zealand'],
  ['UTC', 'Coordinated Universal Time (UTC)'],
]

const partsFor = timeZone => new Intl.DateTimeFormat('en', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset',
})
const toParts = (formatter, time) => Object.fromEntries(formatter.formatToParts(time).map(({ type, value }) => [type, value]))
const dateOf = ({ year, month, day }) => `${year}-${month}-${day}`
const slotClock = (timeZone, withMinutes = false) => new Intl.DateTimeFormat('en', {
  timeZone, hour: 'numeric', minute: withMinutes ? '2-digit' : undefined, hour12: true,
})

export function meetingDateInZone(timeZone, time) {
  return dateOf(toParts(partsFor(timeZone), time))
}

export function meetingSlots(date, timeZone, now) {
  if (!date) return []
  const midnight = Date.parse(`${date}T00:00Z`)
  const zone = partsFor(timeZone)
  const clock = slotClock(timeZone)
  const detailedClock = slotClock(timeZone, true)
  // Sample both sides of the date so daylight-saving changes supply both offsets.
  const offsets = new Set([-24, 0, 24, 48].map(hours => toParts(zone, midnight + hours * hourMs).timeZoneName))
  return Array.from(offsets).flatMap(offset =>
    Array.from({ length: 24 }, (_, hour) => {
      const timestamp = Date.parse(`${date}T${String(hour).padStart(2, '0')}:00${offset.slice(3) || 'Z'}`)
      const local = toParts(zone, timestamp)
      if (timestamp <= now || dateOf(local) !== date || Number(local.hour) !== hour || local.minute !== '00') return null
      const end = timestamp + hourMs
      const endLocal = toParts(zone, end)
      const endOffset = endLocal.timeZoneName
      const labelClock = endLocal.minute === '00' ? clock : detailedClock
      const label = offsets.size > 1
        ? `${labelClock.format(timestamp)} (${offset}) – ${labelClock.format(end)} (${endOffset})`
        : labelClock.formatRange(timestamp, end)
      return { timestamp, label }
    }).filter(Boolean),
  ).sort((a, b) => a.timestamp - b.timestamp)
}

export function meetingRange(timestamp, timeZone) {
  const formatter = new Intl.DateTimeFormat('en', {
    timeZone, month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
  })
  const end = timestamp + hourMs
  const zone = partsFor(timeZone)
  const startOffset = toParts(zone, timestamp).timeZoneName
  const endOffset = toParts(zone, end).timeZoneName
  return startOffset === endOffset
    ? `${formatter.formatRange(timestamp, end)} (${startOffset})`
    : `${formatter.format(timestamp)} (${startOffset}) – ${formatter.format(end)} (${endOffset})`
}

export const meetingRangeInIndia = timestamp => meetingRange(timestamp, indiaZone)
