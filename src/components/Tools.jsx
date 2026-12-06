const Figma = () => (
  <svg viewBox="0 0 38 57" className="h-20 w-auto" role="img" aria-label="Figma logo">
    <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
  </svg>
)

// Adobe-style app tile: dark rounded square, coloured outline and letters.
const AdobeTile = ({ bg, color, letters, label }) => (
  <svg viewBox="0 0 80 80" className="h-20 w-20" role="img" aria-label={label}>
    <rect x="2" y="2" width="76" height="76" rx="16" fill={bg} stroke={color} strokeWidth="3" />
    <text x="40" y="53" textAnchor="middle" fontSize="38" fontWeight="700" fill={color} fontFamily="Helvetica Neue, Arial, sans-serif">{letters}</text>
  </svg>
)

const tools = [
  { name: 'Figma', icon: <Figma /> },
  { name: 'Adobe Photoshop', icon: <AdobeTile bg="#001E36" color="#31A8FF" letters="Ps" label="Adobe Photoshop logo" /> },
  { name: 'Adobe Illustrator', icon: <AdobeTile bg="#330000" color="#FF9A00" letters="Ai" label="Adobe Illustrator logo" /> },
]

export default function Tools() {
  return (
    <section id="tools" className="scroll-mt-24 border-t border-ink/15 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Tools &amp; Software</h2>
        <ul className="mt-14 grid gap-6 sm:grid-cols-3">
          {tools.map((t) => (
            <li key={t.name} className="group flex h-56 flex-col items-center justify-center gap-6 rounded-2xl bg-white p-8 ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 hover:ring-plum/60">
              <span className="flex h-20 items-center transition-transform duration-300 group-hover:scale-110">{t.icon}</span>
              <span className="font-display text-xl font-bold">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
