const blocks = [
  ['Creative interests', 'Brand marks and logo design, event posters, interface and print mockups, and menu layouts. I enjoy any brief where a clear visual idea has to work at a glance.'],
  ['My approach', 'I start with what the design needs to say and who will see it. Then I choose a small set of colours and type, build a layout with room to breathe, and keep every detail consistent from one piece to the next.'],
]
export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-ink/15 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">About me</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl">
          I’m Amna, a graphic designer based in Faisalabad, Pakistan. I care about how an idea looks and how quickly it is understood: good design earns attention first and then rewards it.
        </p>
        <div className="mt-14 grid gap-6 text-left md:grid-cols-2">
          {blocks.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-8 ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
              <h3 className="font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 leading-relaxed text-mute">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
