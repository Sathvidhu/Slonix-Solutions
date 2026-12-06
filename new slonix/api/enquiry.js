import { enquiryCampaignFields, enquiryProjectFields, formatProjectBrief, services } from '../src/data.js'

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ received: false })
  }

  const origin = request.headers.origin
  const host = request.headers.host
  if (!host || (origin && origin !== `https://${host}` && origin !== `http://${host}`)) {
    return response.status(403).json({ received: false })
  }
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
    return response.status(415).json({ received: false })
  }

  const id = request.headers['idempotency-key']
  const body = request.body
  if (!body || typeof body !== 'object' || typeof id !== 'string' || !/^[a-f0-9-]{36}$/i.test(id)) {
    return response.status(400).json({ received: false })
  }
  const { name = '', email, company, message, service, website, campaign } = body
  const selectedService = services.find(item => item.slug === service)
  if (
    website !== '' ||
    typeof name !== 'string' || name.length > 100 || (name !== '' && !name.trim()) ||
    typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof company !== 'string' || company.trim().length < 2 || company.length > 120 ||
    typeof message !== 'string' || message.trim().length < 10 || message.length > 4000 ||
    enquiryProjectFields.some(([key, , max]) => body[key] !== undefined && (typeof body[key] !== 'string' || body[key].length > max)) ||
    (service !== '' && !selectedService)
  ) {
    return response.status(422).json({ received: false })
  }

  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO } = process.env
  if (!RESEND_API_KEY || !ENQUIRY_FROM || !ENQUIRY_TO) {
    return response.status(503).json({ received: false })
  }

  const campaignLines = enquiryCampaignFields.flatMap(key => {
    const value = campaign?.[key]
    if (typeof value !== 'string') return []
    const clean = value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120)
    return clean ? [`${key}: ${clean}`] : []
  })
  const campaignText = campaignLines.length ? `\n\nCampaign attribution\n${campaignLines.join('\n')}` : ''

  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': id,
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO],
        reply_to: email.trim(),
        subject: `Slonix project enquiry | ${selectedService?.title ?? 'General enquiry'}`,
        text: formatProjectBrief(body) + campaignText,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (delivery.ok) return response.status(200).json({ received: true })
  } catch (error) {
    console.error('Enquiry delivery request failed', error.name)
  }

  return response.status(502).json({ received: false })
}
