const MAX_BODY_BYTES = 16_000

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function respond(res, status, body) {
  res.status(status).json(body)
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return respond(res, 405, { error: 'Method not allowed.' })
  }

  const origin = req.headers.origin
  const host = req.headers.host
  let originHost = ''
  try { originHost = new URL(origin).host } catch {}
  if (!originHost || !host || originHost !== host) {
    return respond(res, 403, { error: 'Request origin could not be verified.' })
  }

  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {})
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    return respond(res, 413, { error: 'Request is too large.' })
  }

  let input
  try {
    input = typeof req.body === 'object' && req.body ? req.body : JSON.parse(raw)
  } catch {
    return respond(res, 400, { error: 'Invalid request body.' })
  }

  // Quietly accept honeypot submissions without retaining or forwarding them.
  if (text(input.website, 200)) return respond(res, 202, { accepted: true })

  const name = text(input.name, 100)
  const email = text(input.email, 254)
  const company = text(input.company, 120)
  const message = text(input.message, 2_000)
  const interest = text(input.interest, 120)
  const budget = text(input.budget, 80)
  const timeline = text(input.timeline, 80)
  const type = input.type === 'product_interest' ? 'product_interest' : 'project_enquiry'

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length < 10) {
    return respond(res, 400, { error: 'Enter a valid name, email and message (at least 10 characters).' })
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY ||
      !process.env.RESEND_API_KEY || !process.env.LEAD_TO_EMAIL || !process.env.LEAD_FROM_EMAIL) {
    return respond(res, 503, { error: 'Secure enquiry storage and email delivery are not configured yet. Use the email or WhatsApp draft option instead.' })
  }

  const row = {
    type,
    name,
    email,
    company: company || null,
    interest: interest || null,
    budget: budget || null,
    timeline: timeline || null,
    message,
    source: text(input.source, 160) || null,
  }

  try {
    const dbResponse = await fetch(`${process.env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        'content-type': 'application/json',
        prefer: 'return=minimal',
      },
      body: JSON.stringify(row),
    })
    if (!dbResponse.ok) {
      console.error('Lead persistence failed:', dbResponse.status)
      return respond(res, 502, { error: 'We could not securely store your enquiry. Please use the email or WhatsApp draft option.' })
    }
    let notificationSent = false
    try {
      const notification = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL,
          to: [process.env.LEAD_TO_EMAIL],
          reply_to: email,
          subject: type === 'product_interest' ? `Product interest: ${interest || 'Nestcraft product'}` : 'New Nestcraft project enquiry',
          text: [
            `Type: ${type}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company || 'Not provided'}`,
            `Interest: ${interest || 'Not provided'}`,
            `Budget: ${budget || 'Not provided'}`,
            `Timeline: ${timeline || 'Not provided'}`,
            `Source: ${row.source || 'Not provided'}`,
            '',
            message,
          ].join('\n'),
        }),
      })
      notificationSent = notification.ok
      if (!notification.ok) console.error('Lead notification failed:', notification.status)
    } catch (error) {
      console.error('Lead notification request failed:', error?.message || 'unknown error')
    }
    return respond(res, 201, { accepted: true, notificationSent })
  } catch (error) {
    console.error('Lead persistence request failed:', error?.message || 'unknown error')
    return respond(res, 502, { error: 'We could not securely store your enquiry. Please use the email or WhatsApp draft option.' })
  }
}
