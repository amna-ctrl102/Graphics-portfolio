import { useEffect, useRef } from 'react'

export default function Lightbox({ items, index, onChange, onClose }) {
  const closeRef = useRef(null)
  const item = items[index]
  const go = (d) => onChange((index + d + items.length) % items.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (items.length > 1 && e.key === 'ArrowRight') go(1)
      if (items.length > 1 && e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  })

  const btn = 'rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur hover:bg-white/25 transition-colors'
  return (
    <div role="dialog" aria-modal="true" aria-label={item.alt} className="fixed inset-0 z-50 flex flex-col bg-ink/95 p-4 sm:p-8" onClick={onClose}>
      <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-white/70">{item.caption || item.alt}{items.length > 1 && ` (${index + 1} of ${items.length})`}</p>
        <button ref={closeRef} className={btn} onClick={onClose}>Close</button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
        <img src={item.full} alt={item.alt} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
      </div>
      {items.length > 1 && (
        <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
          <button className={btn} onClick={() => go(-1)}>Previous</button>
          <button className={btn} onClick={() => go(1)}>Next</button>
        </div>
      )}
    </div>
  )
}
