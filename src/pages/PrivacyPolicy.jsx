// pages/PrivacyPolicy.jsx
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { FaShieldAlt, FaUserLock, FaDatabase, FaEnvelope, FaClock } from 'react-icons/fa'

export default function PrivacyPolicy() {
  const sections = [
    {
      icon: FaShieldAlt,
      title: "Information We Collect",
      content: `We collect information that you provide directly to us, including:
• Contact information (name, email address, phone number)
• Project details and requirements
• Communication records
• Any other information you choose to send us

When secure enquiry storage is configured, the website also collects the name, email address, enquiry text and optional details that you submit through its forms.`
    },
    {
      icon: FaDatabase,
      title: "How We Use Your Information",
      content: `We use the collected information for:
• Providing and improving our development services
• Communicating with you about your projects
• Responding to inquiries and discussing requested services
• Maintaining and improving the website where applicable
• Meeting applicable legal obligations`
    },
    {
      icon: FaUserLock,
      title: "Data Protection & Security",
      content: `When secure enquiry storage is configured, form submissions are transmitted over HTTPS and stored in a restricted Supabase database for the purpose of responding to your enquiry. If storage is unavailable, the website does not record the form and offers an email or WhatsApp draft instead. Any draft is sent only if you choose to send it in your email or messaging application. Please do not include passwords, payment-card details, or other sensitive information in an enquiry.`
    },
    {
      icon: FaClock,
      title: "Data Retention",
      content: `Enquiry records are retained only as long as needed to respond, manage related work and meet applicable legal obligations. You may contact us at nestcraftsol@gmail.com to ask about or request deletion of information associated with your enquiry.`
    },
    {
      icon: FaEnvelope,
      title: "Your Rights & Choices",
      content: `You have the right to:
• Access and receive copies of your personal data
• Correct inaccurate or incomplete information
• Request deletion of your personal data
• Object to or restrict certain processing
• Ask questions about information you have provided

To exercise these rights, contact us at nestcraftsol@gmail.com`
    }
  ]

  return (
    <div className="pt-20 pb-16 bg-gradient-to-b from-gray-50 to-white">
<SEO title="Privacy Policy | Nestcraft Solutions" description="Review how Nestcraft Solutions uses and protects contact details and project information submitted through its website forms." url="https://www.nestcraftsol.com/privacy-policy" />

      <div className="container mx-auto px-6 max-w-4xl">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block bg-gradient-to-r from-orange-500 to-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 shadow-lg"
          >
            TRANSPARENCY & TRUST
          </motion.span>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            At Nest Craft, we're committed to protecting your privacy and being transparent about how we handle your data. This policy explains our practices in clear, simple terms.
          </p>

          {/* Last Updated */}
          <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200 inline-block">
            <p className="text-blue-800 font-semibold">
              📅 Last Updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Nestcraft Solutions (SMC-Private) Ltd. ("we," "our," or "us") uses information provided through this website to respond to inquiries and discuss requested services.
          </p>
          <p className="text-gray-600 leading-relaxed">
            This policy describes information submitted through this website and the third-party services used to operate it.
          </p>
        </motion.div>

        {/* Main Content Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Additional Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Third-Party Services */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-orange-50 rounded-2xl p-6 border border-orange-200"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-3">Third-Party Services</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Securely stored form submissions are processed by Supabase as our database service. The website also uses Google Analytics and LinkedIn Insight Tag. When a Meta Pixel ID is configured, Meta Pixel may process website usage and device information, including page views and contact interactions, under Meta's privacy terms. These analytics and advertising services may process usage and device information under their respective privacy policies. Email and WhatsApp drafts are handled by those providers only if you choose to send them.
            </p>
          </motion.div>

          {/* International Transfers */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50 rounded-2xl p-6 border border-blue-200"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-3">International Data</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our hosting, database and analytics providers may process information in countries other than yours. Their processing is subject to their published privacy terms and the configuration of the relevant service.
            </p>
          </motion.div>
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-500 to-blue-500 rounded-2xl p-8 text-white mt-12 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Questions About Privacy?</h3>
          <p className="mb-6 opacity-90">
            We're here to help you understand our privacy practices.
          </p>
          <div className="space-y-2 text-sm">
            <p>📧 Email: nestcraftsol@gmail.com</p>
            <p>🌐 Website: nestcraftsol.com</p>
            <p>🌐 Working remotely with businesses in Pakistan and worldwide</p>
          </div>
        </motion.div>

        {/* Policy Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            We may update this policy from time to time. We'll notify you of any significant changes 
            by posting the new policy on this page and updating the "Last Updated" date.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
