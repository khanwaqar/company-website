// App.jsx
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'
import CopilotDemo from './pages/CopilotDemo'
import Contact from './pages/ContactUs'
import AboutPage from './pages/AboutPage'
import NotFound from './pages/NotFound'
import PrivacyPolicy from './pages/PrivacyPolicy'
import { LabsPage, PartnershipsPage, ProjectDetailPage } from './pages/Innovation'
import WhatsAppChat from './components/WhatsappChat'
import TawkTo from './components/TawkTo'
import MetaPixel from './components/MetaPixel'

// 🔥 CLEANED: No trailing spaces anywhere
const siteConfig = {
  title: "Nestcraft Solutions Pakistan | Software Development & AI Engineering",
  description: "Nestcraft Solutions is a software development company based in Rawalpindi, Pakistan, building custom web applications, business software, e-commerce platforms and practical AI automation for businesses and agencies in Pakistan and internationally.",
  url: "https://www.nestcraftsol.com",
  image: "https://www.nestcraftsol.com/assets/logo/logo1.png",
  author: "Nestcraft Solutions",
  keywords: "business websites, e-commerce development, custom business software, POS, inventory, remote software development, Nestcraft Solutions",
  twitterHandle: "@nestcraft",
  locale: "en_US",
  type: "website"
}

// Page transition wrapper
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

// Main layout component
function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white">
      <MetaPixel />
      {/* Global SEO Meta Tags (fallback) */}
      <Helmet>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="author" content={siteConfig.author} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="language" content="en" />
        <meta name="rating" content="general" />
        <link rel="canonical" href={`${siteConfig.url}${location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '')}`} />
        
        {/* Open Graph */}
        <meta property="og:type" content={siteConfig.type} />
        <meta property="og:site_name" content="Nestcraft Solutions" />
        <meta property="og:locale" content={siteConfig.locale} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={siteConfig.twitterHandle} />
        <meta name="twitter:creator" content={siteConfig.twitterHandle} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {/* Preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        
        {/* Structured Data (Organization) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.nestcraftsol.com/#organization",
                "name": "Nestcraft Solutions",
                "legalName": "Nestcraft Solutions (SMC-Private) Ltd.",
                "alternateName": ["Nestcraft Solutions Pakistan", "Nest Craft Solutions"],
                "url": "https://www.nestcraftsol.com",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://www.nestcraftsol.com/assets/logo/logo1.png"
                },
                "description": siteConfig.description,
                "areaServed": [{ "@type": "Country", "name": "Pakistan" }, { "@type": "Country", "name": "United Kingdom" }, { "@type": "Place", "name": "Europe" }, { "@type": "Place", "name": "North America" }, { "@type": "Place", "name": "Gulf Cooperation Council" }],
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+92-346-590-9523",
                  "contactType": "customer service",
                  "email": "nestcraftsol@gmail.com",
                  "availableLanguage": "en"
                },
                "sameAs": [
                  "https://www.linkedin.com/company/109730088",
                  "https://github.com/nestcraftsol",
                  "https://x.com/NestCraftSol"
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://www.nestcraftsol.com/#website",
                "url": "https://www.nestcraftsol.com",
                "name": "Nestcraft Solutions",
                "description": siteConfig.description,
                "publisher": { "@id": "https://www.nestcraftsol.com/#organization" }
              }
            ]
          })}
        </script>
      </Helmet>

      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <PageWrapper><Home /></PageWrapper>
          } />
          <Route path="/about" element={
            <PageWrapper><AboutPage /></PageWrapper>
          } />
          <Route path="/services" element={
            <PageWrapper><Services /></PageWrapper>
          } />
          <Route path="/work" element={
            <PageWrapper><Work /></PageWrapper>
          } />
          <Route path="/work/:slug" element={<PageWrapper><Work /></PageWrapper>} />
          <Route path="/copilot-demo" element={<PageWrapper><CopilotDemo /></PageWrapper>} />
          <Route path="/labs" element={<PageWrapper><LabsPage /></PageWrapper>} />
          <Route path="/labs/:slug" element={<PageWrapper><ProjectDetailPage /></PageWrapper>} />
          <Route path="/partnerships" element={<PageWrapper><PartnershipsPage /></PageWrapper>} />
          <Route path="/contact" element={
            <PageWrapper><Contact /></PageWrapper>
          } />
          <Route path="/privacy-policy" element={
            <PageWrapper><PrivacyPolicy /></PageWrapper>
          } />
          <Route path="*" element={
            <PageWrapper><NotFound /></PageWrapper>
          } />
        </Routes>
        {/* <WhatsAppChat /> */}
         <TawkTo />
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  )
}
