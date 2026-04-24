'use client'

const partners = [
  { name: 'TCS', abbr: 'TCS' },
  { name: 'Wipro', abbr: 'WIP' },
  { name: 'Infosys', abbr: 'INF' },
  { name: 'HCL', abbr: 'HCL' },
  { name: 'Cognizant', abbr: 'COG' },
  { name: 'Accenture', abbr: 'ACC' },
  { name: 'Deloitte', abbr: 'DEL' },
  { name: 'IBM', abbr: 'IBM' },
  { name: 'Amazon', abbr: 'AMZ' },
  { name: 'Google', abbr: 'GGL' },
  { name: 'Microsoft', abbr: 'MSF' },
  { name: 'Capgemini', abbr: 'CAP' },
]

export default function Partners() {
  const doubled = [...partners, ...partners]

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center mb-10">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
          Trusted by 200+ leading enterprises
        </p>
      </div>

      <div className="marquee-container">
        <div className="marquee-track">
          {doubled.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm hover:shadow-md transition-shadow flex-shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center">
                <span className="text-white text-xs font-bold">{p.abbr.slice(0, 2)}</span>
              </div>
              <span className="text-gray-700 font-semibold text-sm whitespace-nowrap">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
