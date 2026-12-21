import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { aiProducts, labProjects } from '../sections/data/innovationData'

const wrap = 'mx-auto max-w-7xl px-6'
function Header({ eyebrow, title, body }) {
  return <header className="nc-subhero"><div className={wrap}><span className="nc-kicker">{eyebrow}</span><h1>{title}</h1><p>{body}</p></div></header>
}
export function LabsPage() {
  return <main className="nc-page nc-innovation"><Helmet><title>Nestcraft Labs | Engineering Experiments & Portfolio Projects</title><meta name="description" content="Explore Nestcraft Labs experiments and portfolio demonstrations in weather, finance, travel, deals, news and mobile apps."/><link rel="canonical" href="https://www.nestcraftsol.com/labs"/></Helmet><Header eyebrow="RESEARCH · EXPERIMENT · LEARN" title="Nestcraft Labs" body="A space for engineering experimentation, technical research and portfolio demonstrations. These projects are not presented as established commercial products."/><section className={`${wrap} nc-catalog`}><div className="nc-catalog-grid">{labProjects.map((p,i)=><article className="nc-catalog-card" key={p.name}>{p.image ? <img className="nc-lab-image" src={p.image} alt={`${p.name} project screenshot`} loading="lazy" /> : <div className="nc-card-symbol">{String(i+1).padStart(2,'0')}</div>}<div className="nc-card-label">{p.platform} <span>·</span> {p.status}</div><h2>{p.name}</h2><p>{p.description}</p><p className="nc-stack"><b>Technology</b> {p.stack}</p>{p.note&&<p className="nc-note">{p.note}</p>}<div className="nc-card-actions"><Link to={`/labs/${p.name.toLowerCase()}`}>Project details ↗</Link>{p.href&&<a href={p.href} target="_blank" rel="noreferrer">Live demo ↗</a>}{p.code&&<a href={p.code} target="_blank" rel="noreferrer">GitHub ↗</a>}</div></article>)}</div></section><div className={wrap}><p className="nc-footnote">Demos and development status reflect available project information at publication time. Availability and functionality may change.</p></div></main>
}

function InterestForm({ product }) {
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [notificationSent, setNotificationSent] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const text = `AI product interest registration\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nCompany: ${d.get('company') || 'Not provided'}\nProduct: ${product}\nUse case: ${d.get('usecase')}`
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          type: 'product_interest',
          name: d.get('name'),
          email: d.get('email'),
          company: d.get('company'),
          interest: product,
          message: d.get('usecase'),
          website: d.get('website'),
          source: window.location.pathname,
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your interest could not be recorded.')
      setNotificationSent(Boolean(result.notificationSent))
      setSent(true)
    } catch (err) {
      setError(err.message || 'Secure submission is unavailable.')
      setDraft(text)
    } finally {
      setSending(false)
    }
  }
  if (sent) return <p className="nc-interest-draft" role="status"><b>Interest recorded.</b><span>Your message has been securely stored{notificationSent ? ' and the team has been notified.' : '; email notification could not be confirmed. Contact nestcraftsol@gmail.com for time-sensitive enquiries.'} This product remains planned for development and is not currently available.</span></p>
  if (draft) return <div className="nc-interest-draft" role="status"><b>Your interest message is ready.</b><p>{error || 'Secure storage is unavailable.'} Nothing was stored. Choose email and send, or copy the message below.</p><a href={`mailto:nestcraftsol@gmail.com?subject=${encodeURIComponent(`Interest in ${product}`)}&body=${encodeURIComponent(draft)}`}>Open email draft ↗</a><textarea readOnly aria-label="Interest message draft" value={draft}/><button onClick={()=>setDraft('')}>Edit registration</button></div>
  return <form className="nc-interest-form" onSubmit={submit}><label>Name<input name="name" required maxLength="100" autoComplete="name"/></label><label>Email<input type="email" name="email" required maxLength="254" autoComplete="email"/></label><label>Company name <span>(optional)</span><input name="company" maxLength="120" autoComplete="organization"/></label><label>Intended use case<textarea name="usecase" required minLength="10" maxLength="1000" rows="3"/></label><label className="nc-honeypot" aria-hidden="true">Leave blank<input name="website" tabIndex="-1" autoComplete="off"/></label>{error&&<small role="alert">{error} Nothing was stored. You can prepare an email draft below instead.</small>}<button type="submit" disabled={sending}>{sending?'Sending securely…':'Register your interest ↗'}</button><small>Secure storage is attempted first. If unavailable, nothing is sent and an email draft is offered.</small></form>
}
export function AIPage() {
  const [category, setCategory] = useState('All')
  const categories = ['All', 'AI Business Product', 'AI Mobile Application']
  const visibleProducts = aiProducts.filter((p) => category === 'All' || p.category === category)
  return <main className="nc-page nc-innovation"><Helmet><title>Nestcraft AI | Planned AI Product Concepts</title><meta name="description" content="Discover Nestcraft AI product concepts for business automation, knowledge assistants and mobile applications. All products are planned for development."/><link rel="canonical" href="https://www.nestcraftsol.com/nestcraft-ai"/></Helmet><Header eyebrow="NESTCRAFT AI · PRODUCT CONCEPTS" title="Building intelligent products for real-world problems." body="Nestcraft AI explores intelligent software powered by language models, AI agents, retrieval-augmented generation, computer vision and automation. The products below are concepts planned for development—not currently available products."/><section className={wrap}><div className="nc-ai-disclaimer"><b>STATUS FOR EVERY PRODUCT: Planned for Development</b><span>These concepts are not completed, available for purchase or accepting subscriptions. Registering interest opens an email draft; it does not promise availability.</span></div><div className="nc-ai-filters" role="group" aria-label="Filter AI products">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item === 'All' ? 'All 24' : item === 'AI Business Product' ? 'Business (12)' : 'Mobile (12)'}</button>)}</div><div className="nc-ai-grid">{visibleProducts.map((p,i)=><article className="nc-ai-card" key={p.name}><span className="nc-ai-icon" aria-hidden="true">{['✳','◉','▧','⌁','◇','⌖'][i%6]}</span><span className="nc-status">Planned for Development</span><h3>{p.name}</h3><p>{p.description}</p><span className="nc-card-label">{p.category}</span><details><summary>Register your interest</summary><InterestForm product={p.name}/></details></article>)}</div></section></main>
}
export function CommercePage() {
  const features=['E-commerce storefront management','Product and inventory management','Order management','Customer relationship management','Point of sale','Courier and payment integrations','WhatsApp commerce','AI-powered sales assistance','Business analytics','Multi-channel commerce management']
  return <main className="nc-page"><Helmet><title>Commerce360 | Planned Commerce Platform</title><meta name="description" content="Commerce360 is Nestcraft's planned flagship intelligent commerce management platform. Proposed capabilities and development status."/><link rel="canonical" href="https://www.nestcraftsol.com/commerce360"/></Helmet><Header eyebrow="NESTCRAFT PRODUCT · COMMERCE" title="One connected view of your commerce." body="Commerce360 is Nestcraft's planned flagship intelligent commerce management platform. The capabilities below are proposed—not operational modules."/><section className={`${wrap} nc-commerce`}><div className="nc-commerce-note"><span>DEVELOPMENT STATUS</span><h2>Planned flagship platform</h2><p>Commerce360 is in the planning stage. No modules are represented as currently available or operational.</p></div><div className="nc-commerce-grid">{features.map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}<b>Planned</b></div>)}</div><Link className="nc-button" to="/contact">Discuss a commerce challenge ↗</Link></section></main>
}
export function PartnershipsPage() {
  return <main className="nc-page"><Helmet><title>White-label Development Partnerships | Nestcraft Solutions</title><meta name="description" content="Flexible white-label software development and engineering capacity for international agencies, with clear communication and long-term collaboration."/><link rel="canonical" href="https://www.nestcraftsol.com/partnerships"/></Helmet><Header eyebrow="AGENCY PARTNERSHIPS · INTERNATIONAL DELIVERY" title="A dependable engineering partner behind your brand." body="Flexible, confidential software delivery for international software and digital agencies. Add engineering capacity while keeping your client relationships and delivery experience yours."/><section className={`${wrap} nc-commerce`}><div className="nc-partner nc-partner-light"><div><h2>Built for collaboration that lasts.</h2><p>Work directly with technical leadership, agree scope and communication up front, and collaborate project-by-project or through ongoing engineering support.</p><Link className="nc-button" to="/contact">Start a partnership conversation ↗</Link></div><ul>{['White-label software development','Dedicated senior development resources','PHP, Symfony and Laravel','React, Next.js, Node.js and Python','AI integrations and automation','Maintenance and technical support','Confidential client delivery'].map(x=><li key={x}>↗ &nbsp;{x}</li>)}</ul></div><div className="nc-region-list">Supporting agency teams across the UK, Belgium, Netherlands, Germany, United States, Canada, UAE, Saudi Arabia and Pakistan.</div></section></main>
}
export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = labProjects.find(p => p.name.toLowerCase() === slug)
  if (!project) return <main className="nc-page"><Header eyebrow="NESTCRAFT LABS · PROJECT" title="Project not found" body="This project may have moved or is not part of the current lab portfolio."/><section className={`${wrap} nc-commerce`}><Link className="nc-button" to="/labs">Back to Nestcraft Labs ↗</Link></section></main>
  return <main className="nc-page"><Helmet><title>{project.name} | Nestcraft Labs</title><meta name="description" content={project.description}/><link rel="canonical" href={`https://www.nestcraftsol.com/labs/${slug}`}/></Helmet><Header eyebrow={`NESTCRAFT LABS · ${project.platform} · ${project.status}`} title={project.name} body={project.description}/><section className={`${wrap} nc-commerce`}><div className="nc-commerce-note"><span>PROJECT STATUS</span><h2>{project.status}</h2><p>{project.note || 'Portfolio and experimentation project. Technologies and functionality are described only where verified.'}</p></div><p><b>Verified technology:</b> {project.stack}</p><div className="nc-actions">{project.href&&<a className="nc-button" href={project.href} target="_blank" rel="noreferrer">Open available demo ↗</a>}<Link className="nc-text-link" to="/labs">All lab projects ↗</Link></div></section></main>
}
