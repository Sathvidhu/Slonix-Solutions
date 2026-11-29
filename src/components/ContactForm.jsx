import { useRef, useState } from 'react'
import { company, services } from '../data'
import { Arrow } from './UI'

export default function ContactForm({ service }) {
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const attempt = useRef(null)

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    pending.current = true
    const form = event.currentTarget
    const payload = JSON.stringify(Object.fromEntries(new FormData(form)))
    setStatus('sending')

    try {
      if (attempt.current?.payload !== payload) {
        attempt.current = { payload, id: crypto.randomUUID() }
      }
      const result = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': attempt.current.id },
        body: payload,
        signal: AbortSignal.timeout(15000),
      })
      const confirmation = await result.json()
      if (!result.ok || confirmation.received !== true) throw new Error('Enquiry not accepted')
      form.reset()
      attempt.current = null
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  return <form className="contact-form" onSubmit={submit} aria-label="Project enquiry">
    <fieldset disabled={status === 'sending'}>
      <div className="form-row">
        <label>Work email <span>*</span><input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>Company <span>*</span><input name="company" autoComplete="organization" required minLength={2} maxLength={120}/></label>
      </div>
      <label>Service<select name="service" defaultValue={services.some(item => item.slug === service) ? service : ''}>
        <option value="">Help me choose</option>
        {services.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
      </select></label>
      <label>Project brief <span>*</span><textarea name="message" rows={5} required minLength={10} maxLength={4000} placeholder="Share the location, scope, and target timeline."/></label>
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <button className="button primary" type="submit">{status === 'sending' ? 'Sending…' : 'Send enquiry'} <Arrow/></button>
    </fieldset>
    <div className="enquiry-status" role="status">
      {status === 'sent' && <p>Your enquiry has been received. Thank you for reaching out.</p>}
      {status === 'error' && <p>We couldn’t confirm receipt. Try again or email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>}
    </div>
  </form>
}
