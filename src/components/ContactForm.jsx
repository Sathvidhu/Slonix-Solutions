import { useRef, useState } from 'react'
import { company, enquiryCampaignFields, formatProjectBrief, services } from '../data'
import { Arrow } from './UI'

const emailOnly = import.meta.env.MODE === 'review'
const accessKey = import.meta.env.WEB3FORMS_ACCESS_KEY
const subject = 'New Enquiry'
const meetingZone = 'India Standard Time (UTC+05:30)'
const istCalendar = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' })

function earliestMeetingDate() {
  const parts = Object.fromEntries(istCalendar.formatToParts().map(({ type, value }) => [type, value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}

function enquiryDraft(fields) {
  const body = formatProjectBrief({
    ...fields,
    message: `Service: ${fields.service}\nRequested meeting: ${fields.meeting} (${meetingZone})\n\n${fields.message}`,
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
  const pending = useRef(false)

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
    const { meetingDate, meetingTime, botcheck, ...fields } = Object.fromEntries(new FormData(form))
    const timeInput = form.elements.namedItem('meetingTime')
    if (Date.parse(`${meetingDate}T${meetingTime}+05:30`) <= Date.now()) {
      timeInput.setCustomValidity('Choose a meeting date and time in the future.')
      timeInput.reportValidity()
      return
    }
    fields.email = fields.email.trim()
    fields.service = services.find(item => item.slug === fields.service)?.title ?? 'Help me choose'
    fields.meeting = `${meetingDate} at ${meetingTime}`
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
      meeting: `${fields.meeting} (${meetingZone})`,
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
      setStatus('sent')
    } catch {
      setEmailDraft(enquiryDraft(fields))
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  return <form className="contact-form" onSubmit={submit} onChange={event => {
    if (event.target.name === 'meetingDate' || event.target.name === 'meetingTime') {
      event.currentTarget.elements.namedItem('meetingTime').setCustomValidity('')
    }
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
        <label>Company name <span>*</span><input name="company" autoComplete="organization" required minLength={2} maxLength={120}/></label>
        <label>Service <span>*</span><select className="enquiry-service" name="service" required defaultValue={services.some(item => item.slug === service) ? service : ''}>
          <option value="" disabled>Select a service</option>
          <option value="help-me-choose">Help me choose</option>
          {services.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </select></label>
      </div>
      <fieldset className="enquiry-meeting" aria-describedby="meeting-zone">
        <legend>Book a meeting</legend>
        <p id="meeting-zone">{meetingZone}</p>
        <div className="form-row">
          <label>Date <span>*</span><input name="meetingDate" type="date" min={earliestMeetingDate()} required/></label>
          <label>Time <span>*</span><input name="meetingTime" type="time" required/></label>
        </div>
      </fieldset>
      <label>Project brief <span>*</span><textarea name="message" rows={4} required minLength={10} maxLength={4000} placeholder="What drawings, models, or coordination work do you need?"/></label>
      <div hidden><label>Leave unchecked<input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off"/></label></div>
      <p className="form-use-note">{emailOnly ? 'This preview prepares your brief for email.' : 'We’ll review your brief and email you to confirm your meeting time.'} Ask us about an NDA before sharing confidential files. <a href="/privacy/">Enquiry privacy notice</a>.</p>
      <button className="button primary project-brief-cta enquiry-submit" type="submit">
        {emailOnly ? 'Prepare Brief for Email' : status === 'sending' ? 'Sending…' : 'Send My Brief'} <Arrow/>
      </button>
    </fieldset>
    <div className="enquiry-status" role="status">
      {status === 'sent' && <p>Your enquiry has been submitted. We’ll email you to confirm your meeting time.</p>}
      {status === 'draft' && <p>Your brief is ready to email.</p>}
      {status === 'error' && <p>We couldn’t confirm receipt. Try again or send your brief by email.</p>}
    </div>
    {(status === 'draft' || status === 'error') && <div className="enquiry-actions">
      <a href={emailDraft.url}>Open email draft</a>
      <button type="button" onClick={copyBrief}>Copy brief</button>
      <p>Send to {company.email}</p>
      <div role="status">{copyStatus}</div>
      {copyStatus.startsWith('Select') && <textarea readOnly aria-label="Prepared brief" value={emailDraft.text} rows={5}/>}
    </div>}
  </form>
}
