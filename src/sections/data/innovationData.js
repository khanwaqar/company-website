export const labProjects = [
  { name: 'SkyPulse', description: 'Weather forecasting and location-based weather application.', platform: 'Web', status: 'Portfolio Project', stack: 'React; public weather APIs', href: 'https://weather-react-wine.vercel.app/', code: 'https://github.com/khanwaqar/weather-react' },
  { name: 'ForexPulse', description: 'Currency conversion, foreign exchange rates and financial visualization.', platform: 'Web', status: 'Portfolio Project', stack: 'React; public Forex APIs', href: 'https://react-forex-project-simple.vercel.app/', code: 'https://github.com/khanwaqar/react-forex-project-simple' },
  { name: 'Tripverse', description: 'Travel discovery, destination guides and intelligent trip planning.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'DealPulse', description: 'Product deal aggregation, price comparison and promotional discovery.', platform: 'Web', status: 'Portfolio Project', stack: 'Next.js; Python; Redis; MongoDB', href: 'https://salesdeals.waqarlabs.online' },
  { name: 'NewsHub', description: 'News aggregation, AI-assisted news summaries and mobile news discovery.', platform: 'Web', status: 'Portfolio Project', stack: 'Next.js; Node.js; MongoDB; OpenAI API', href: 'https://newshub.waqarlabs.online' },
  { name: 'Finora', description: 'Personal finance and financial management application concept.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'CareerPilot', description: 'Career development, job discovery and career assistance platform.', platform: 'Web', status: 'Coming Soon', stack: 'Not verified' },
  { name: 'CommitteeMate', description: 'Committee savings app supporting installments, members, payouts, payment tracking and reporting.', platform: 'Mobile', status: 'In Development', stack: 'Not verified', note: 'Tested as a development app; awaiting final updates and production release preparation.' },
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
