import { useState } from 'react'
import Lightbox from './Lightbox'

const FIT = {
  logos: 'aspect-square p-6 sm:p-8',
  card: 'aspect-[4/3] p-4 sm:p-6',
  page: 'aspect-[1/1.414] p-2',
}

function Tile({ item, onOpen, fit }) {
  return (
    <figure className="w-full">
      <button
        onClick={onOpen}
        aria-label={`View ${item.alt} larger`}
        className={`group flex w-full cursor-zoom-in items-center justify-center overflow-hidden bg-white ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 hover:ring-plum/60 ${FIT[fit] || ''}`}
      >
        <img
          src={item.src} alt={item.alt} width={item.width} height={item.height}
          loading="lazy" decoding="async"
          className={fit ? 'max-h-full max-w-full object-contain' : 'h-auto w-full'}
        />
      </button>
      {item.caption && <figcaption className="mt-3 text-center text-sm text-mute">{item.caption}</figcaption>}
    </figure>
  )
}

export default function Project({ p }) {
  const [open, setOpen] = useState(null)
  const L = p.layout
  const split = L === 'split'
  const openAt = (i) => () => setOpen(i)

  const header = (
    <header className={split ? 'text-center md:col-span-6 md:self-center md:text-left' : 'mx-auto mb-12 max-w-2xl text-center'}>
      <span className="inline-block rounded-full border border-ink/25 px-3 py-1 text-sm text-mute">{p.category}</span>
      <h3 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">{p.title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-mute">{p.desc}</p>
      {split && <button onClick={openAt(0)} className="mt-8 rounded-full bg-ink px-6 py-3 text-white transition-colors hover:bg-plum">View full poster</button>}
    </header>
  )

  // Each layout: wrapper classes, per-item classes, image fit mode.
  const cfg = {
    single: { wrap: 'mx-auto max-w-[780px] bg-white p-4 ring-1 ring-ink/10 sm:p-10', item: '', fit: null },
    logos: { wrap: 'mx-auto flex max-w-4xl flex-wrap justify-center gap-4 sm:gap-6', item: 'w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)]', fit: 'logos' },
    mockups: { wrap: 'mx-auto grid max-w-5xl gap-6 md:grid-cols-2', item: '', fit: 'card' },
    menu: { wrap: 'mx-auto flex max-w-7xl flex-wrap justify-center gap-4 sm:gap-6', item: 'w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]', fit: 'page' },
  }[L]

  return (
    <article id={p.id} className="scroll-mt-20 border-t border-ink/15 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {split ? (
          <div className="grid items-center gap-10 md:grid-cols-12">
            {header}
            <div className="mx-auto w-full max-w-sm md:col-span-5 md:col-start-8 md:max-w-none">
              <Tile item={p.items[0]} onOpen={openAt(0)} />
            </div>
          </div>
        ) : (
          <>
            {header}
            <div className={cfg.wrap}>
              {L === 'single' ? (
                <Tile item={p.items[0]} onOpen={openAt(0)} />
              ) : p.items.map((item, i) => (
                <div key={item.src} className={cfg.item}><Tile item={item} fit={cfg.fit} onOpen={openAt(i)} /></div>
              ))}
            </div>
          </>
        )}
      </div>
      {open !== null && <Lightbox items={p.items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </article>
  )
}
