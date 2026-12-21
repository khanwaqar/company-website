export const labProjects = [
  { name: 'SkyPulse', description: 'Responsive weather intelligence dashboard for current conditions, forecasts, air quality and city comparisons. Forecast and air-quality values are modelled estimates, not official warnings.', platform: 'Web', status: 'Portfolio Project', stack: 'React; Open-Meteo APIs', image: '/assets/images/labs/skypulse-desktop.png', href: 'https://weather-react-wine.vercel.app/', code: 'https://github.com/khanwaqar/weather-react' },
  { name: 'ForexPulse', description: 'Currency conversion and financial dashboard with rate comparisons, historical views and practical currency tools.', platform: 'Web', status: 'Portfolio Project', stack: 'React; public Forex APIs', image: '/assets/images/labs/forexpulse-desktop.png', href: 'https://react-forex-project-simple.vercel.app/', code: 'https://github.com/khanwaqar/react-forex-project-simple' },
  { name: 'Tripverse', description: 'Travel discovery, destination guides and intelligent trip planning.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'DealPulse', description: 'Product deal discovery and price-comparison project. Its previously listed public demo domain did not resolve at review time.', platform: 'Web', status: 'Portfolio Project', stack: 'Not fully verified' },
  { name: 'NewsHub', description: 'News discovery project with web and mobile application components. Its previously listed public demo domain did not resolve at review time.', platform: 'Web & Mobile', status: 'Portfolio Project', stack: 'Next.js web app; separate mobile app' },
  { name: 'Finora', description: 'Personal finance and financial management application concept.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'CareerPilot', description: 'Career development, job discovery and career assistance platform.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'CommitteeMate', description: 'Offline-first mobile organizer for rotating savings committees (BCs / ROSCAs), including committee and planned payout information. It does not handle or transfer money.', platform: 'Mobile', status: 'In Development', stack: 'Expo / React Native; SQLite', note: 'Development build; production release preparation remains. Planned payouts are not completed transfers.' },
]

const business = [
  ['KnowledgeCraft AI','Business knowledge assistant powered by RAG, private documents and enterprise knowledge bases.'],
  ['ChatCraft AI','AI-powered WhatsApp sales agent for inquiries, product recommendations, order confirmation and follow-ups.'],
  ['InvoiceCraft AI','Intelligent invoice, receipt and business document processing.'],
  ['DataCraft AI','Natural-language database queries, business intelligence and reporting.'],
  ['HireCraft AI','Recruitment assistance, CV analysis and interview preparation for human-led recruitment.'],
  ['TenderCraft AI','Intelligent tender discovery and proposal assistance.'],
  ['CodeCraft AI','Codebase intelligence and software repository knowledge assistant.'],
  ['SupportCraft AI','Knowledge-driven customer support automation.'],
  ['MarketCraft AI','AI-powered marketing and content assistance.'],
  ['VoiceCraft AI','Intelligent voice receptionist and appointment assistant.'],
  ['ResearchCraft AI','Evidence-based market and competitor research.'],
  ['StudyCraft AI','Intelligent learning, document explanations and educational assistance.'],
]
const mobile = [
  ['Paisa AI','Intelligent personal expense tracker with voice and receipt-based entry.'],
  ['DayPilot AI','Daily tasks, reminders and personal scheduling assistant.'],
  ['GroceryPilot AI','Smart grocery lists and household shopping management.'],
  ['KitchenCraft AI','Ingredient-based recipe and meal planning assistant.'],
  ['NoteCraft AI','Intelligent voice notes, transcription and organization.'],
  ['SpeakCraft AI','AI-powered English speaking and communication coach.'],
  ['StudyBuddy AI','Guided homework and learning assistant.'],
  ['FamilyMate AI','Intelligent household and family organizer.'],
  ['DocPilot AI','Document scanning, translation, summarization and question answering.'],
  ['AutoMate AI','Vehicle maintenance, fuel and service management.'],
  ['WardrobeCraft AI','Digital wardrobe and outfit recommendation assistant.'],
  ['BillMate AI','Intelligent household bill and utility management.'],
]
export const aiProducts = [
  ...business.map(([name, description]) => ({ name, description, category: 'AI Business Product' })),
  ...mobile.map(([name, description]) => ({ name, description, category: 'AI Mobile Application' })),
]
