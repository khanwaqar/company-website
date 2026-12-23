import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const services = [
  ['Custom Software Development','Enterprise web applications, SaaS platforms, business management systems, CRM and ERP integrations, and API development.'],
  ['Web Development','Corporate websites, e-commerce platforms, responsive web applications and content management systems.'],
  ['Mobile Application Development','Android and iOS application delivery, including React Native and Expo cross-platform development.'],
  ['AI Development & Automation','LLM integrations, retrieval-augmented generation, AI assistants, document processing, workflow automation and analytics integrations scoped to business needs.'],
  ['Legacy Application Modernization','PHP application upgrades, Symfony and Laravel modernization, database migrations, API modernization and performance improvements.'],
  ['Dedicated Development Resources','Senior backend and full-stack engineering support, flexible resourcing and long-term development partnerships.'],
  ['White-label Development','Confidential software development for international agencies, project collaboration and additional engineering capacity.'],
  ['Cloud & DevOps','Linux server management, cloud deployment, CI/CD pipelines, application monitoring and infrastructure maintenance.'],
  ['E-commerce & Digital Commerce','Online stores, inventory and order management, point of sale, payment and courier integrations and business automation.'],
]
export default function ServicesPage() {
  return <main className="nc-page"><Helmet><title>Software Development & AI Engineering Services | Nestcraft</title><meta name="description" content="Remote custom software, web and mobile development, AI automation and cloud engineering for businesses and agencies in Pakistan and worldwide."/><link rel="canonical" href="https://www.nestcraftsol.com/services"/></Helmet><header className="nc-subhero"><div className="nc-wrap"><span className="nc-kicker">SOFTWARE DEVELOPMENT · AI ENGINEERING</span><h1>Engineering to solve the problem—not just ship the code.</h1><p>Work with a technical partner for digital products, business automation and long-term engineering support. Scope and delivery approach are agreed together.</p><Link className="nc-button" to="/contact">Book a free consultation ↗</Link></div></header><section className="nc-wrap nc-catalog"><div className="nc-catalog-grid">{services.map(([title,description],i)=><article className="nc-catalog-card" key={title}><div className="nc-card-symbol">{String(i+1).padStart(2,'0')}</div><h2>{title}</h2><p>{description}</p></article>)}</div><div className="nc-region-list">Remote collaboration for agencies and businesses in Pakistan and internationally. After an enquiry, we discuss goals and constraints, then agree scope, milestones and a delivery approach before work begins.</div><div className="nc-actions"><Link className="nc-button" to="/contact">Discuss a project ↗</Link></div></section></main>
}
