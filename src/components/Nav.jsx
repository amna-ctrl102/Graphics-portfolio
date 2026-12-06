import { useState } from 'react'
import { profile } from '../data'

const links = [['About', '#about'], ['Explore My Work', '#work']]
const underline = 'relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-plum after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const initials = profile.name.split(' ').map((w) => w[0]).join('')
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" onClick={close} className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-white transition-colors group-hover:bg-plum">{initials}</span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight">{profile.name}</span>
            <span className="block text-xs text-mute">{profile.title}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 text-[15px] text-mute md:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className={underline}>{l}</a></li>)}
          <li><a href="#contact" className="rounded-full bg-ink px-5 py-2.5 text-white transition-colors hover:bg-plum">Contact</a></li>
        </ul>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" className={`grid transition-all duration-300 md:hidden ${open ? 'grid-rows-[1fr] border-t border-ink/10' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5 text-lg">
          {[...links, ['Contact', '#contact']].map(([l, h]) => (
            <li key={h}><a href={h} onClick={close} tabIndex={open ? 0 : -1} className="block border-b border-ink/10 py-4 last:border-0 hover:text-plum">{l}</a></li>
          ))}
        </ul>
      </div>
    </header>
  )
}
