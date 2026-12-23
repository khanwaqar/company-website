import { useState } from 'react'
import SEO from '../components/SEO'

const sampleQuestion = 'What services can Nestcraft offer, and what should I avoid promising?'
const sampleAnswer = 'Nestcraft can discuss custom software and SaaS, business systems and integrations, AI engineering and automation, responsive websites and e-commerce, and engineering partnerships. Describe these as capabilities, then review scope before committing to price, dates, availability, or outcomes.'

export default function CopilotDemo() {
  const [view, setView] = useState('discover')
  const [campaign, setCampaign] = useState('Agencies exploring white-label web development')
  const [region, setRegion] = useState('Munich, Germany')
  const [showLead, setShowLead] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  function showSampleLead(event) {
    event.preventDefault()
    setShowLead(true)
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] px-4 pb-20 pt-28 text-[#17201d] sm:px-6">
      <SEO
        title="Nestcraft Business Copilot Demo | Nestcraft Solutions"
        description="Explore a safe, simulated walkthrough of Nestcraft's internal business copilot. It uses fictional sample data and does not connect to live services."
        url="https://www.nestcraftsol.com/copilot-demo"
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[.2em] text-[#56705f]">INTERNAL PROTOTYPE · SIMULATED WALKTHROUGH</span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Nestcraft Business Copilot</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">A private business-development workspace concept for reviewing public evidence and asking questions about approved Nestcraft information.</p>
        </div>

        <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <strong>Demo only:</strong> this walkthrough uses fictional sample data. It makes no API calls, runs no live web search, sends no messages, and saves no records. The production Copilot is a separate private, authenticated service.
        </div>

        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Copilot demo views">
          <button type="button" role="tab" aria-selected={view === 'discover'} onClick={() => setView('discover')} className={`rounded-md px-4 py-2 text-sm font-semibold ${view === 'discover' ? 'bg-[#20382f] text-white' : 'border border-gray-300 bg-white text-gray-700'}`}>Discover leads</button>
          <button type="button" role="tab" aria-selected={view === 'ask'} onClick={() => setView('ask')} className={`rounded-md px-4 py-2 text-sm font-semibold ${view === 'ask' ? 'bg-[#20382f] text-white' : 'border border-gray-300 bg-white text-gray-700'}`}>Ask Copilot</button>
        </div>

        {view === 'discover' ? (
          <section role="tabpanel" aria-labelledby="discover-tab" className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)]">
            <form onSubmit={showSampleLead} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#a75236]">01 · SAMPLE CAMPAIGN</p>
              <h2 className="mt-2 text-xl font-semibold">Explore lead discovery</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">In the private tool, search results are reviewed against the campaign and source evidence before a prospect is researched.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium sm:col-span-2">Campaign focus
                  <input value={campaign} onChange={event => setCampaign(event.target.value)} className="rounded-md border border-gray-300 px-3 py-3 font-normal" />
                </label>
                <label className="grid gap-2 text-sm font-medium">Location or market
                  <input value={region} onChange={event => setRegion(event.target.value)} className="rounded-md border border-gray-300 px-3 py-3 font-normal" />
                </label>
                <label className="grid gap-2 text-sm font-medium">Lead type
                  <select defaultValue="Agency partnership" className="rounded-md border border-gray-300 bg-white px-3 py-3 font-normal">
                    <option>Agency partnership</option>
                    <option>Direct customer</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="mt-5 rounded-md bg-[#20382f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#bd6744]">Show fictional sample result →</button>
              <p className="mt-3 text-xs text-gray-500">This button only reveals the static example below. Your entries stay in this page state and are discarded when you leave.</p>
            </form>
            <aside className="rounded-xl bg-[#20382f] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#d3ae8f]">HOW THE PRIVATE TOOL WORKS</p>
              <ol className="mt-4 space-y-4 text-sm leading-6 text-gray-200">
                <li><strong className="text-white">01 · Find evidence.</strong> Search public sources and show the source link with the candidate.</li>
                <li><strong className="text-white">02 · Review fit.</strong> A person reviews the candidate before starting full research.</li>
                <li><strong className="text-white">03 · Draft only.</strong> Outreach is prepared for human review and is never sent automatically.</li>
              </ol>
              <p className="mt-5 border-t border-white/20 pt-4 text-xs leading-5 text-gray-300">The public walkthrough below is simulated; it does not demonstrate live search accuracy.</p>
            </aside>

            {showLead && <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2" aria-live="polite">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="text-xs font-bold uppercase tracking-widest text-[#a75236]">SAMPLE RESULT · FICTIONAL</p><h2 className="mt-2 text-xl font-semibold">Northstar Web Studio</h2></div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">Not a real prospect</span>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-gray-700">Example evidence excerpt: “Northstar Web Studio is a fictional sample business created to demonstrate how a candidate and evidence excerpt could be displayed.”</p>
              <div className="mt-4 rounded-md bg-gray-50 p-4 text-sm"><strong>Source:</strong> fictional sample text · no source URL or real-world claim</div>
              <button type="button" disabled className="mt-5 cursor-not-allowed rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-500">Approval disabled in public demo</button>
            </article>}
          </section>
        ) : (
          <section role="tabpanel" aria-labelledby="ask-tab" className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)]">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#a75236]">APPROVED KNOWLEDGE · SAMPLE ANSWER</p>
              <h2 className="mt-2 text-xl font-semibold">Ask Nestcraft Copilot</h2>
              <div className="mt-5 rounded-lg bg-[#f1f4f7] p-4 text-sm text-gray-800"><strong>Sample question</strong><p className="mt-2">{sampleQuestion}</p></div>
              {showAnswer && <div className="mt-4 rounded-lg border border-gray-200 p-4 text-sm leading-6 text-gray-700" aria-live="polite"><strong className="text-[#20382f]">Simulated answer</strong><p className="mt-2">{sampleAnswer}</p><p className="mt-3 border-t border-gray-200 pt-3 text-xs text-gray-500">Illustrative answer based on approved Nestcraft service guidance. Not generated by a live model.</p></div>}
              <button type="button" onClick={() => setShowAnswer(true)} className="mt-5 rounded-md bg-[#20382f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#bd6744]">Show sample answer →</button>
            </div>
            <aside className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#56705f]">GROUNDING & REVIEW</p>
              <h3 className="mt-3 text-lg font-semibold">Use approved company information</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">The private Copilot retrieves approved Nestcraft documents and displays source references. This sample answer reminds the team to confirm scope before making commitments.</p>
              <p className="mt-4 rounded-md bg-gray-50 p-3 text-xs leading-5 text-gray-600">No price, delivery date, availability, or business result is promised in this example.</p>
            </aside>
          </section>
        )}
      </div>
    </main>
  )
}
