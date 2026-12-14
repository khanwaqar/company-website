// pages/Home.jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import WhatsAppChat from "../components/WhatsappChat";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";


export default function Home() {
  useEffect(() => {
    document.title = "Nestcraft Solutions – Websites & Custom Business Software";
  }, []);

  const services = [
    {
      icon: "🚀",
      title: "Custom Business Software",
      description: "Software shaped around your business requirements, including POS, inventory, financial and operations systems.",
      technologies: ["React", "Node.js", "Python", "AWS", "MongoDB"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    },
    {
      icon: "📱",
      title: "Business Websites & E-commerce",
      description: "Websites and online stores designed around your business, products and customers.",
      technologies: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    },
    {
      icon: "☁️",
      title: "Integrations & Migration",
      description: "Connect services and move existing data or systems as part of an agreed project scope.",
      technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    },
    {
      icon: "🛠️",
      title: "Training & Maintenance",
      description: "Team training, ongoing maintenance and support can be included where they fit the project requirements.",
      technologies: ["Digital Transformation", "Tech Audit", "Architecture", "Strategy"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    },
    {
      icon: "🌐",
      title: "Flexible Project Engagements",
      description: "Discuss a focused short project or a longer software build; scope and delivery approach are agreed before work begins.",
      technologies: ["Full-time", "Part-time", "Project-based", "Hybrid"],
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    },
    {
      icon: "🔒",
      title: "Business Systems",
      description: "Plan systems that support day-to-day business operations, with integrations, migration and training considered in the project scope.",
      technologies: ["Security Audit", "Pen Testing", "Monitoring", "Support"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  const technologies = [
    "React", "Next.js", "Node.js", "Python", "TypeScript", "AWS", 
    "Azure", "Docker", "Kubernetes", "MongoDB", "PostgreSQL", "Firebase"
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We analyze your requirements, define project scope, and create a detailed roadmap."
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Our designers create wireframes and prototypes for your approval before development."
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Agile development with continuous testing and regular progress updates."
    },
    {
      step: "04",
      title: "Deployment & Support",
      description: "Seamless deployment followed by ongoing maintenance and support services."
    }
  ];

  return (
    <main className="overflow-hidden bg-gray-950 text-white relative">
      <Helmet>
        <title>Nestcraft Solutions – Websites & Custom Business Software</title>
        <meta
          name="description"
          content="Nestcraft Solutions works remotely with businesses in Pakistan and worldwide to build websites, e-commerce stores and custom business software. Discuss your project for a tailored quote."
        />
        <link rel="canonical" href="https://nestcraftsol.com" />
      </Helmet>

      <SEO
        title="Nestcraft Solutions – Websites & Custom Business Software"
        description="Nestcraft Solutions works remotely with businesses in Pakistan and worldwide on business websites, e-commerce and custom software. Discuss your project for a tailored quote."
        url="https://nestcraftsol.com"
        image="https://nestcraftsol.com/assets/images/Hero.jpg"
      />


      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-gray-900 via-orange-900/10 to-blue-900/20 text-white pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="container mx-auto px-6 text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Websites & Software
            <span className="block bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              for Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-300 text-xl md:text-2xl max-w-4xl mx-auto mb-10 font-light"
          >
            We work remotely with businesses in Pakistan and worldwide to build business websites, e-commerce stores and custom software such as POS, inventory, financial and operations systems. Integrations, migration, team training and maintenance can also be discussed.
          </motion.p>
          <p className="text-orange-200 font-semibold mb-8">Discuss your project with us for a tailored quote. Scope and price are agreed before work begins.</p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            <Link
              to="/contact"
              className="bg-gradient-to-r from-orange-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
            >
              Discuss your project
            </Link>
            <Link
              to="/services"
              className="border border-gray-600 hover:border-orange-500 text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Tech Stack Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex overflow-hidden space-x-12 py-4 border-y border-gray-800"
          >
            <div className="flex space-x-12 animate-marquee whitespace-nowrap">
              {technologies.map((tech, index) => (
                <span key={index} className="text-gray-400 font-mono text-sm hover:text-orange-400 transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>


      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-gray-950">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">IT Services</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Comprehensive technology solutions to drive your business forward in the digital landscape
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-orange-500/50 hover:bg-gradient-to-br hover:from-orange-500/5 hover:to-blue-500/5 transition-all duration-300 group"
              >
                <div className="text-3xl mb-4 bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gradient-to-r from-orange-500/10 to-blue-500/10 text-orange-400 rounded-full text-xs border border-orange-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-lg w-full h-48 object-cover border border-gray-800 group-hover:border-orange-500/30 transition-colors"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
            >
              View All Services
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">Development Process</span>
            </h2>
            <p className="text-gray-400 text-xl">
              A structured approach to ensure project success and client satisfaction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto group-hover:scale-110 transition-transform">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-orange-900/20 to-blue-900/20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Have a website or software project in mind?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-300 text-xl mb-10 leading-relaxed"
          >
            Tell us what your business needs. We’ll discuss the requirements and confirm scope and price before work begins.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
          >
            <Link
              to="/contact"
              className="bg-gradient-to-r from-orange-500 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
            >
              Request a quote
            </Link>
            <Link
              to="/work"
              className="border border-gray-600 hover:border-orange-500 text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              View Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400"
          >
            <p className="mb-2">📧 nestcraftsol@gmail.com</p>
            <p className="mb-2">📞 +92 (346) 5909523</p>
            <p>🌐 Working remotely with businesses in Pakistan and worldwide</p>
          </motion.div>
        </div>
      </section>

      {/* FLOATING WHATSAPP CHAT */}
      <WhatsAppChat />
    </main>
  );
}
