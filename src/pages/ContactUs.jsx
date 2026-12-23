// pages/ContactPage.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPaperPlane, FaCalendarAlt, FaEnvelope, FaRocket, FaUsers, FaLightbulb, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { FiMessageSquare, FiUser, FiMail, FiDollarSign, FiClock, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/SEO'
import { emailDraftUrl, formatContactDraft, whatsappDraftUrl } from '../lib/contactDraft'
import { trackMetaEvent } from '../lib/metaPixel'

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    budget: '',
    timeline: '',
    message: '',
    interestedInOffshoreTeam: false
  })
  const [contactDraft, setContactDraft] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [notificationSent, setNotificationSent] = useState(false)
  const [submissionError, setSubmissionError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormState({
      ...formState,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmissionError('')
    try {
      const website = new FormData(e.currentTarget).get('website')
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          type: 'project_enquiry',
          ...formState,
          message: formState.message,
          website,
          source: window.location.pathname,
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your enquiry could not be recorded.')
      if (result.accepted === true && !website) trackMetaEvent('Lead')
      setNotificationSent(Boolean(result.notificationSent))
      setSubmitted(true)
      window.gtag?.('event', 'lead_recorded', { event_category: 'lead', event_label: 'contact_enquiry' })
    } catch (error) {
      setSubmissionError(error.message || 'Secure submission is unavailable.')
      setContactDraft(formatContactDraft(formState))
      window.gtag?.('event', 'form_draft_created', { event_category: 'lead', event_label: 'contact_draft_created' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactMethods = [
    {
      icon: FaEnvelope,
      title: "Email Directly",
      description: "nestcraftsol@gmail.com",
      action: "mailto:nestcraftsol@gmail.com",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: FaCalendarAlt,
      title: "Call or WhatsApp",
      description: "+92 346 5909523",
      action: "tel:+923465909523",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FaPhone,
      title: "Enquiry follow-up",
      description: "We will follow up by email",
      action: null,
      color: "from-green-500 to-green-600"
    }
  ]

  return (
    <div className="pt-20 pb-16 bg-gradient-to-b from-gray-50 to-white min-h-screen">
<SEO title="Discuss Your Project | Nestcraft Solutions" description="Tell Nestcraft about your website, e-commerce or software project. Enquiries use secure storage when available, with email or WhatsApp draft fallback." url="https://www.nestcraftsol.com/contact" />

      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900/30 py-20 lg:py-28 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        
        <div className="container mx-auto px-6 relative">
          <div className="max-w-6xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-blue-500/20 border border-orange-500/30 text-orange-300 text-sm font-semibold px-6 py-3 rounded-full mb-8 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          REMOTE PROJECTS: PAKISTAN & WORLDWIDE
                </div>
              </motion.div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Let's Build Your
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-blue-400 bg-clip-text text-transparent">
                  Website or Business Software
                </span>
              </h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed"
              >
                Tell us about the business website, e-commerce store or custom software you need. We confirm scope and final price before work begins.
              </motion.p>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mx-auto mb-12 grid w-full max-w-md grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-4"
              >
                {[
                  { number: "Pakistan", label: "Remote collaboration" },
                  { number: "Worldwide", label: "Remote collaboration" }
                ].map((stat, i) => (
                  <div key={i} className="min-w-0 text-center">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:p-4">
                      <div className="mb-1 text-xl font-bold text-white sm:text-2xl">{stat.number}</div>
                      <div className="text-xs text-gray-300 sm:text-sm">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Contact Nestcraft Solutions to discuss a website, e-commerce store or custom business software project.
              </p>
            </motion.div>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  {method.action ? (
                    <a
                      href={method.action}
                      className="block bg-white p-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl hover:border-orange-300 transition-all duration-300 group-hover:scale-105"
                    >
                      <div className={`w-14 h-14 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                        <method.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2 group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                        {method.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{method.description}</p>
                    </a>
                  ) : (
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                      <div className={`w-14 h-14 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                        <method.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2">{method.title}</h3>
                      <p className="text-gray-600 text-sm">{method.description}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-2xl p-6 border border-orange-200"
            >
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                <FaMapMarkerAlt className="w-5 h-5 text-orange-500 mr-2" />
                NestCraft Solutions
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>🌐 Working remotely with businesses in Pakistan and worldwide</p>
                <p>📧 nestcraftsol@gmail.com</p>
                <p>📞 +92 346 5909523</p>
              </div>
            </motion.div>

            {/* Offshore Team CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-6 text-white"
            >
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaUsers className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Business software support</h3>
                  <p className="text-sm text-gray-300">
                    Need a POS, inventory, financial or operations system? Describe your requirements in the form. Migration and team training can be discussed as part of scope.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div role="status" className="bg-green-50 border border-green-200 rounded-3xl p-12 text-center shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Enquiry recorded</h2>
                <p className="text-lg text-gray-700">Your enquiry has been securely recorded.{notificationSent ? ' The team has been notified.' : ' Email notification could not be confirmed; for time-sensitive enquiries, contact us directly at nestcraftsol@gmail.com.'}</p>
              </div>
            ) : !contactDraft ? (
              <motion.form
                method="post"
                action="/api/leads"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <FiUser className="w-4 h-4 mr-2 text-gray-500" />
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="Alex Morgan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <FiMail className="w-4 h-4 mr-2 text-gray-500" />
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="alex@startup.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <FiDollarSign className="w-4 h-4 mr-2 text-gray-500" />
                      Budget (optional)
                    </label>
                    <select
                      name="budget"
                      value={formState.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select an option</option>
                      <option value="Flexible">Flexible</option>
                      <option value="Discuss">Prefer to discuss</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <FiClock className="w-4 h-4 mr-2 text-gray-500" />
                      Timeline *
                    </label>
                    <select
                      name="timeline"
                      required
                      value={formState.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">When do you need this?</option>
                      <option value="ASAP">As soon as practical</option>
                      <option value="1-2 months">1-2 months</option>
                      <option value="3-6 months">3-6 months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <FiMessageSquare className="w-4 h-4 mr-2 text-gray-500" />
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    required
                    maxLength={2000}
                    rows="5"
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your website or software requirements, integrations, data migration or team training needs."
                  />
                </div>
                <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                  <label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
                </div>

                <div className="flex items-start mb-8 p-4 bg-gradient-to-r from-orange-50 to-blue-50 rounded-xl border border-orange-200">
                  <input
                    type="checkbox"
                    name="interestedInOffshoreTeam"
                    checked={formState.interestedInOffshoreTeam}
                    onChange={handleChange}
                    className="mt-1 w-5 h-5 text-orange-600 rounded focus:ring-orange-500 border-gray-300"
                  />
                  <label className="ml-3 text-sm text-gray-700">
                    <span className="font-semibold">I may need migration or team training</span>
                    <br />
                    <span className="text-gray-500">We can discuss these as part of the project scope.</span>
                  </label>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-orange-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
                >
                  <FaPaperPlane className="w-5 h-5" />
                  <span>{isSubmitting ? 'Sending securely…' : 'Send project enquiry'}</span>
                  <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-center text-sm text-gray-500 mt-4">
                  Your enquiry is sent securely and stored only when secure storage is available. If storage is unavailable, your details are not sent; you can choose to open an email or WhatsApp draft instead. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.
                </p>
                {submissionError && <p role="alert" className="mt-3 text-center text-sm text-amber-800">{submissionError} You can still prepare an email or WhatsApp draft below.</p>}
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-12 text-center shadow-lg"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <FaPaperPlane className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Your message is ready to send</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Choose Email or WhatsApp and press Send in that app. This website does not send automatically. If neither app opens, copy the draft below and send it manually.
                </p>
                <textarea aria-label="Your message draft" readOnly value={contactDraft} rows={7} className="mb-6 w-full rounded-xl border border-gray-300 bg-white p-3 text-left text-sm text-gray-700" />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a href={emailDraftUrl(contactDraft)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">Open email draft</motion.a>
                  <motion.a href={whatsappDraftUrl(contactDraft)} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-xl border border-green-600 px-8 py-3 font-semibold text-green-800 hover:bg-green-50">Open WhatsApp draft</motion.a>
                  <motion.a
                    href="/work"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
                  >
                    View Our Work
                  </motion.a>
                </div>
                <button type="button" onClick={() => setContactDraft('')} className="mt-6 text-sm font-semibold text-orange-700 underline">Edit message</button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
