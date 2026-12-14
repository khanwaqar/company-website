const FORM_ENDPOINT = 'https://formsubmit.co/ajax/nestcraftsol@gmail.com'

export default async function submitContactForm(fields) {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: fields.name,
      email: fields.email,
      _replyto: fields.email,
      company: fields.company || '',
      budget: fields.budget || 'Not provided',
      timeline: fields.timeline || 'Not provided',
      message: fields.message,
      additional_support: fields.interestedInOffshoreTeam ? 'Migration or team training requested' : 'No additional support selected',
      _subject: 'New Nestcraft website enquiry',
      _template: 'table',
      _url: 'https://www.nestcraftsol.com/contact',
    }),
  })

  const result = await response.json().catch(() => null)
  if (!response.ok || String(result?.success).toLowerCase() !== 'true') {
    throw new Error('The form service did not accept the message')
  }

  return result
}
