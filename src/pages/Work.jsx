import { Helmet } from 'react-helmet-async'
import { projectsData } from '../sections/data/projectData'

export default function WorkPage() {
  const repositoryDemoSlugs = new Set([
    'newshub-ai-news-platform',
    'finora-freelance-marketplace',
    'point-of-sale-retail-system',
    'sales-deals-ai-aggregator',
    'weather-app-react',
    'forex-converter-react',
  ])
  const featuredDemos = [
    {
      id: 'aabroo',
      projectName: 'Aabroo — Modest Wear & Hijab',
      status: 'In-house brand',
      overview: 'Aabroo is an in-house modest-wear and hijab brand supported by a full-fledged e-commerce operations platform. Its public storefront includes product and category browsing, product pages, a shopping cart, cash-on-delivery information, delivery and returns details, size help, and customer care.',
      features: ['Browse modest-wear and hijab categories and product details', 'Shopping cart and cash-on-delivery information', 'Shipping, returns, size-help and customer-care pages'],
      image: 'https://www.aabroo.com.pk/storefront/hero/home-desktop.webp',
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
  ]
  const projects = [...featuredDemos, ...projectsData.filter((project) => repositoryDemoSlugs.has(project.slug))]

  return (
    <main className="min-h-screen bg-gray-50 pt-28 pb-16">
      <Helmet>
        <title>Selected Projects & Demos – Nestcraft Solutions</title>
        <meta name="description" content="Explore Aabroo, Nestcraft's in-house modest-wear and hijab brand, along with a fictional restaurant concept and an interactive POS and inventory demo." />
        <link rel="canonical" href="https://nestcraftsol.com/work" />
      </Helmet>
      <header className="bg-gray-900 px-6 py-16 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Selected projects & demos</h1>
        <p className="mx-auto max-w-3xl text-lg text-gray-300">Explore an in-house brand and project concepts. The demos are not presented as client case studies, and no client outcomes are implied.</p>
      </header>
      <section className="container mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-12 md:grid-cols-2 lg:grid-cols-3" aria-label="Selected projects and demos">
        {projects.map((project) => {
          const stack = Object.values(project.techStack || {}).join(', ') || project.tags?.join(', ')
          return <article key={project.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            {project.image && <img src={project.image} alt={project.imageAlt || `${project.projectName} preview`} loading="lazy" className="h-48 w-full bg-gray-100 object-cover" />}
            <div className="p-6">
              <span className="mb-3 inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800">{project.status || 'Demo / in-house project'}</span>
              <h2 className="mb-2 text-xl font-bold text-gray-900">{project.projectName}</h2>
              <p className="mb-4 text-gray-600">{project.overview || project.projectDesc}</p>
              {project.features?.length > 0 && <ul className="mb-4 list-inside list-disc space-y-1 text-sm text-gray-600">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
              {stack && <p className="mb-4 text-sm text-gray-700"><strong>Stack:</strong> {stack}</p>}
              <div className="flex flex-wrap gap-4">
                {project.demo && <a className="font-semibold text-orange-700 underline" href={project.demo} target="_blank" rel="noopener noreferrer">{project.status === 'In-house brand' ? 'Visit storefront' : 'Open demo'}</a>}
                {project.code && <a className="font-semibold text-orange-700 underline" href={project.code} target="_blank" rel="noopener noreferrer">View source</a>}
              </div>
            </div>
          </article>
        })}
      </section>
      <p className="px-6 text-center text-sm text-gray-500">Project details describe the projects and demos shown; demo features and availability may change.</p>
    </main>
  )
}
