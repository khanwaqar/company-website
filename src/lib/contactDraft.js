const CONTACT_EMAIL = 'nestcraftsol@gmail.com'
const WHATSAPP_URL = 'https://wa.me/923465909523'

export function formatContactDraft(fields) {
  return [
    `Name: ${fields.name || ''}`,
    `Email: ${fields.email || ''}`,
    fields.company ? `Company: ${fields.company}` : null,
    `Budget: ${fields.budget || 'Not provided'}`,
    `Timeline: ${fields.timeline || 'Not provided'}`,
    fields.interestedInOffshoreTeam ? 'Additional support: migration or team training' : null,
    '',
    'Project details:',
    fields.message || '',
  ].filter((line) => line !== null).join('\n')
}

export function emailDraftUrl(draft) {
  const subject = encodeURIComponent('Website project enquiry')
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(draft)}`
}

export function whatsappDraftUrl(draft) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(draft)}`
}
