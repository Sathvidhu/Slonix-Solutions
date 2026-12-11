import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { company, enquiryCampaignFields, formatProjectBrief, services } from '../data'
import { Arrow } from './UI'
import MeetingPicker from './MeetingPicker'
import { meetingDateInZone, meetingRange, meetingRangeInIndia } from '../meetingTime'

const emailOnly = import.meta.env.MODE === 'review'
const accessKey = import.meta.env.WEB3FORMS_ACCESS_KEY
const subject = 'New Enquiry'

function enquiryDraft(fields) {
  const body = formatProjectBrief({
    ...fields,
    message: `Service: ${fields.service}\nRequested meeting: ${fields.meeting}\n\n${fields.message}`,
  })
  return {
    url: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
    text: `Subject: ${subject}\n\n${body}`,
  }
}

export default function ContactForm({ service }) {
  const [status, setStatus] = useState('idle')
  const [emailDraft, setEmailDraft] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')
  const [meetingDate, setMeetingDate] = useState('')
  const [meetingTime, setMeetingTime] = useState('')
  const [meetingZone, setMeetingZone] = useState(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return zone === 'Asia/Calcutta' ? 'Asia/Kolkata' : zone
  })
  const [meetingError, setMeetingError] = useState('')
  const pending = useRef(false)

  useEffect(() => {
    if (status !== 'sent') return
    const dismiss = () => setStatus(current => current === 'sent' ? 'idle' : current)
    const timer = window.setTimeout(dismiss, 4500)
    window.addEventListener('scroll', dismiss, { passive: true, once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', dismiss)
    }
  }, [status])

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(emailDraft.text)
      setCopyStatus('Brief copied.')
    } catch {
      setCopyStatus('Select and copy your brief below.')
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const { botcheck, ...fields } = Object.fromEntries(new FormData(form))
    const meeting = Number(meetingTime)
    if (!meetingDate || !meetingTime || meeting <= Date.now()) {
      setMeetingError('Choose a future meeting date and time slot.')
      const timeSelect = form.querySelector('#meeting-slot')
      if (!meetingDate || timeSelect.disabled) form.querySelector('#meeting-date-label + button')?.focus()
      else timeSelect.focus()
      return
    }
    fields.email = fields.email.trim()
    fields.service = services.find(item => item.slug === fields.service)?.title ?? fields.service
    fields.meeting = `${meetingRange(meeting, meetingZone)} (${meetingZone})\nIndia time: ${meetingRangeInIndia(meeting)}`
    setCopyStatus('')
    if (emailOnly) {
      setEmailDraft(enquiryDraft(fields))
      setStatus('draft')
      return
    }
    if (!accessKey) {
      setEmailDraft(enquiryDraft(fields))
      setStatus('error')
      return
    }
    pending.current = true
    const campaignParams = new URLSearchParams(window.location.search)
    const campaign = Object.fromEntries(enquiryCampaignFields
      .map(key => [key, campaignParams.get(key)?.trim().slice(0, 120)])
      .filter(([, value]) => value))
    const payload = JSON.stringify({
      ...fields,
      ...campaign,
      access_key: accessKey,
      subject,
      botcheck: Boolean(botcheck),
    })
    setStatus('sending')

    try {
      const result = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: payload,
        signal: AbortSignal.timeout(15000),
      })
      const confirmation = await result.json()
      if (!result.ok || confirmation.success !== true) throw new Error('Enquiry not accepted')
      form.reset()
      setMeetingDate('')
      setMeetingTime('')
      setStatus('sent')
    } catch {
      setEmailDraft(enquiryDraft(fields))
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  return <><form className="contact-form" onSubmit={submit} onChange={() => {
    if (status === 'draft' || status === 'error' || status === 'sent') {
      setStatus('idle')
      setCopyStatus('')
    }
  }} aria-label="Project enquiry">
    <fieldset disabled={status === 'sending'}>
      <div className="form-row">
        <label>Name <span>*</span><input name="name" autoComplete="name" required maxLength={100}/></label>
        <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      </div>
      <div className="form-row">
        <label>Company Name <span>*</span><input name="company" autoComplete="organization" required minLength={2} maxLength={120}/></label>
        <label>Service <span>*</span><select className="enquiry-service" name="service" required defaultValue={services.some(item => item.slug === service) ? service : ''}>
          <option value="" disabled>Select a Service</option>
          {services.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </select></label>
      </div>
      <MeetingPicker date={meetingDate} time={meetingTime} zone={meetingZone} error={meetingError}
        onZoneChange={zone => {
          setMeetingZone(zone)
          setMeetingTime('')
          setMeetingError('')
          if (meetingDate && meetingDate < meetingDateInZone(zone, Date.now())) setMeetingDate('')
        }}
        onDateChange={date => { setMeetingDate(date); setMeetingTime(''); setMeetingError(''); setStatus('idle') }}
        onTimeChange={time => { setMeetingTime(time); setMeetingError(''); setStatus('idle') }}/>
      <label>Project Brief <span>*</span><textarea name="message" rows={4} required minLength={10} maxLength={4000} placeholder="What drawings, models, or coordination work do you need?"/></label>
      <div hidden><label>Leave unchecked<input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off"/></label></div>
      <p className="form-use-note">{emailOnly ? 'This preview prepares your brief for email.' : 'We’ll review your brief and email you to confirm your meeting time.'} Ask us about an NDA before sharing confidential files. <a href="/privacy/">Enquiry Privacy Notice</a>.</p>
      <button className="button primary project-brief-cta enquiry-submit" type="submit">
        {emailOnly ? 'Prepare Brief for Email' : status === 'sending' ? 'Sending…' : 'Send My Brief'} <Arrow/>
      </button>
    </fieldset>
    <div className="enquiry-status" role="status">
      {status === 'draft' && <p>Your brief is ready to email.</p>}
      {status === 'error' && <p>We couldn’t confirm receipt. Try again or send your brief by email.</p>}
    </div>
    {(status === 'draft' || status === 'error') && <div className="enquiry-actions">
      <a href={emailDraft.url}>Open Email Draft</a>
      <button type="button" onClick={copyBrief}>Copy Brief</button>
      <p>Send to {company.email}</p>
      <div role="status">{copyStatus}</div>
      {copyStatus.startsWith('Select') && <textarea readOnly aria-label="Prepared brief" value={emailDraft.text} rows={5}/>}
    </div>}
  </form>
    {status === 'sent' && createPortal(<div className="enquiry-toast">
      <span className="enquiry-toast-check" aria-hidden="true">✓</span>
      <div role="status"><strong>Brief Sent</strong><p>Thanks for reaching out!</p></div>
      <button type="button" aria-label="Dismiss Success Message" onClick={() => setStatus('idle')}>×</button>
    </div>, document.body)}
  </>
}
