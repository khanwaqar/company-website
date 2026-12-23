import SEO from '../components/SEO'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'

export default function WorkPage() {
  const { slug } = useParams()
  const featuredDemos = [
    {
      id: 'aabroo',
      projectName: 'Aabroo — Modest Wear & Hijab',
      status: 'In-house brand',
      overview: 'Aabroo is an in-house modest-wear and hijab brand supported by a full-fledged e-commerce operations platform. Its public storefront includes product and category browsing, product pages, a shopping cart, cash-on-delivery information, delivery and returns details, size help, and customer care.',
      features: ['Browse modest-wear and hijab categories and product details', 'Shopping cart and cash-on-delivery information', 'Shipping, returns, size-help and customer-care pages'],
      image: 'https://www.aabroo.com.pk/storefront/hero/home-desktop.webp',
      imageAlt: 'Aabroo Hijab storefront project preview',
      demo: 'https://www.aabroo.com.pk',
    },
    {
      id: 'restaurant-demo',
      projectName: 'Cedar & Stone — Restaurant Website',
      status: 'Demo concept by Nestcraft Solutions',
      overview: 'A fictional restaurant one-page website concept with sample menu and demo-only prices, story, gallery, sample opening hours and an illustrative location. No restaurant reservations or enquiries are collected.',
      features: ['Responsive one-page layout', 'Menu, story and gallery sections', 'Clearly marked fictional address, contact details and prices'],
      techStack: { frontend: 'Static HTML, CSS' },
      image: '/assets/images/cedar-stone-restaurant-demo.jpg',
      imageAlt: 'Screenshot of the Cedar & Stone fictional restaurant website concept',
      demo: 'https://restaurant-demo.nestcraftsol.com',
    },
    {
      id: 'pos-demo',
      projectName: 'POS & Inventory — Interactive Demo',
      status: 'Interactive demo only',
      overview: 'A public cashier-role sandbox using an isolated SQLite database with fictional sample products, inventory, customers, vendors and transactions. Demo data is reset daily; this is not a production installation.',
      features: ['Browse seeded products and inventory', 'Explore sample customers, vendors and transactions', 'Create demo sales in an isolated sandbox'],
      techStack: { frontend: 'React', backend: 'Express / Node.js', database: 'SQLite' },
      image: '/assets/images/pos-inventory-demo.jpg',
      imageAlt: 'Screenshot of the interactive POS demo dashboard with fictional sample data',
      demo: 'https://pos-demo.nestcraftsol.com',
    },
    {
      id: 'business-copilot',
      projectName: 'Nestcraft Business Copilot',
      status: 'Internal prototype · public simulation',
      overview: 'Nestcraft’s internal Business Copilot prototype brings public-source lead discovery, review before research, knowledge-grounded questions about approved company information, and draft-only outreach into one private workspace. The public walkthrough uses fictional data and does not connect to the live service.',
      features: ['Discover potential leads from public sources with evidence shown for review', 'Ask questions grounded in approved Nestcraft reference documents', 'Prepare outreach drafts for human review; no automatic sending'],
      techStack: { app: 'Node.js / Express', search: 'SearXNG', localAI: 'Ollama · Qwen3', knowledge: 'PostgreSQL · pgvector' },
      demo: '/copilot-demo',
    },
  ]
  const projects = featuredDemos
  const selectedProject = featuredDemos.find((project) => project.id === slug)
  const pageTitle = selectedProject ? `${selectedProject.projectName} | Nestcraft Work` : 'Work & Demonstrations | Nestcraft Solutions'
  const detailDescriptions = {
    aabroo: 'Aabroo is Nestcraft’s in-house modest-wear brand, with an e-commerce storefront for product browsing, carts and customer information.',
    'restaurant-demo': 'A fictional restaurant website demo with sample menu, prices, hours and illustrative location details. It does not collect reservations.',
    'pos-demo': 'An interactive retail sandbox with fictional sample data for exploring point-of-sale and inventory workflows. It is not a production system.',
    'business-copilot': 'Nestcraft’s internal Business Copilot prototype for evidence-backed lead review and questions grounded in approved company documents. The public demo is simulated and uses fictional data.',
  }
  const pageDescription = selectedProject ? detailDescriptions[slug] : 'View Nestcraft’s in-house brand, clearly labeled demonstrations, and an internal Business Copilot prototype with a safe simulated walkthrough.'

  if (slug && !selectedProject) return <NotFound />

  const stack = selectedProject ? Object.entries(selectedProject.techStack || {}) : []
  const businessProblem = selectedProject?.id === 'aabroo'
    ? 'A modest fashion business needs a digital storefront and workflows to support product discovery and customer orders.'
    : selectedProject?.id === 'restaurant-demo'
      ? 'A restaurant needs a clear, mobile-friendly place to present its identity, menu and visitor information.'
      : selectedProject?.id === 'business-copilot'
        ? 'Nestcraft’s internal team needs a workspace to review potential leads and consult approved company information.'
        : 'Retailers need a simple way to explore sales and inventory workflows in a low-risk demonstration environment.'

  return (
    <main className="min-h-screen bg-gray-50 pt-20 pb-16">
      <SEO
        title={pageTitle}
        description={pageDescription}
        url={`https://www.nestcraftsol.com${selectedProject ? `/work/${slug}` : '/work'}`}
      />
      {selectedProject ? (
        <>
          <header className="bg-gray-900 px-6 py-12 text-white md:py-16">
            <div className="mx-auto max-w-7xl">
              <Link className="mb-8 inline-flex text-sm font-semibold text-orange-200 hover:text-white" to="/work">← Back to selected work</Link>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-orange-300">{selectedProject.status}</p>
              <h1 className="max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">{selectedProject.projectName}</h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-gray-300 md:text-lg">{selectedProject.overview}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {selectedProject.demo && (selectedProject.demo.startsWith('/')
                  ? <Link className="rounded-md bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-400" to={selectedProject.demo}>Open simulated demo ↗</Link>
                  : <a className="rounded-md bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-400" href={selectedProject.demo} target="_blank" rel="noopener noreferrer">{selectedProject.id === 'aabroo' ? 'Visit storefront ↗' : 'Open live demo ↗'}</a>)}
                <Link className="rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10" to="/contact">Discuss a similar project ↗</Link>
              </div>
            </div>
          </header>

          <section className="mx-auto grid max-w-7xl gap-7 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10" aria-label="Project details">
            <div className="min-w-0 space-y-7">
              <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                {selectedProject.image
                  ? <img src={selectedProject.image} alt={selectedProject.imageAlt || `${selectedProject.projectName} preview`} loading="lazy" className="max-h-[520px] w-full bg-gray-100 object-cover" />
                  : <div className="bg-[#20382f] p-6 sm:p-10"><div className="mx-auto max-w-xl rounded-lg border border-white/15 bg-white p-5 shadow-2xl sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-[#a75236]">NESTCRAFT BUSINESS COPILOT</p><h2 className="mt-3 text-2xl font-semibold text-gray-900">Review. Ground. Draft.</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{['Public evidence', 'Approved knowledge', 'Human-reviewed drafts'].map((item, index) => <div key={item} className="rounded-md border border-gray-200 p-3"><span className="text-xs text-gray-400">{String(index + 1).padStart(2, '0')}</span><p className="mt-2 text-sm font-semibold text-gray-800">{item}</p></div>)}</div><p className="mt-5 text-xs leading-5 text-gray-500">Illustrative preview · not a screenshot of the private production workspace</p></div></div>}
                <div className="p-5 sm:p-7">
                  <h2 className="text-xl font-semibold text-gray-900">What this project demonstrates</h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {selectedProject.features?.map((feature, index) => <li key={feature} className="flex gap-3 rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-700"><span className="font-bold text-orange-700">{String(index + 1).padStart(2, '0')}</span><span>{feature}</span></li>)}
                  </ul>
                </div>
              </article>
              <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-700">CONTEXT</p>
                <h2 className="mt-2 text-xl font-semibold text-gray-900">The problem space</h2>
                <p className="mt-3 max-w-3xl leading-7 text-gray-600">{businessProblem}</p>
              </article>
            </div>

            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-700">PROJECT SNAPSHOT</p>
              <dl className="mt-4 divide-y divide-gray-100">
                <div className="py-3"><dt className="text-xs text-gray-500">Project type</dt><dd className="mt-1 font-semibold text-gray-900">{selectedProject.status}</dd></div>
                {stack.length > 0 && <div className="py-3"><dt className="text-xs text-gray-500">Technology</dt><dd className="mt-2 flex flex-wrap gap-2">{stack.map(([label, value]) => <span key={label} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">{value}</span>)}</dd></div>}
                <div className="py-3"><dt className="text-xs text-gray-500">Evidence label</dt><dd className="mt-1 text-sm leading-6 text-gray-700">{selectedProject.id === 'business-copilot' ? 'Internal tool prototype. The public walkthrough is simulated and uses fictional data.' : selectedProject.id === 'aabroo' ? 'Real business project owned by Waqar; not presented as an external client engagement.' : 'Demonstration using fictional or sample data; not presented as client work.'}</dd></div>
              </dl>
              <div className="mt-4 border-t border-gray-100 pt-4">
                <Link className="text-sm font-semibold text-orange-700 underline" to="/work">Browse all projects and demos →</Link>
              </div>
            </aside>
          </section>
        </>
      ) : (
        <>
          <header className="bg-gray-900 px-6 py-16 text-center text-white">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Selected projects & demos</h1>
            <p className="mx-auto max-w-3xl text-lg text-gray-300">Explore an in-house brand and project concepts. The demos are not presented as client case studies, and no client outcomes are implied.</p>
          </header>
          <section className="container mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-12 md:grid-cols-2 lg:grid-cols-3" aria-label="Selected projects and demos">
            {projects.map((project) => {
              const projectStack = Object.values(project.techStack || {}).join(', ')
              return <article key={project.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                {project.image && <img src={project.image} alt={project.imageAlt || `${project.projectName} preview`} loading="lazy" className="h-48 w-full bg-gray-100 object-cover" />}
                <div className="p-6">
                  <span className="mb-3 inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800">{project.status}</span>
                  <h2 className="mb-2 text-xl font-bold text-gray-900">{project.projectName}</h2>
                  <p className="mb-4 text-gray-600">{project.overview}</p>
                  {projectStack && <p className="mb-4 text-sm text-gray-700"><strong>Stack:</strong> {projectStack}</p>}
                  <div className="flex flex-wrap gap-4">
                    {project.demo && (project.demo.startsWith('/')
                      ? <Link className="font-semibold text-orange-700 underline" to={project.demo}>Open simulated demo ↗</Link>
                      : <a className="font-semibold text-orange-700 underline" href={project.demo} target="_blank" rel="noopener noreferrer">{project.id === 'aabroo' ? 'Visit storefront' : 'Open demo'}</a>)}
                    <Link className="font-semibold text-orange-700 underline" to={`/work/${project.id}`}>Project details ↗</Link>
                  </div>
                </div>
              </article>
            })}
          </section>
          <p className="px-6 text-center text-sm text-gray-500">Project details describe the projects and demos shown; demo features and availability may change.</p>
        </>
      )}
    </main>
  )
}
