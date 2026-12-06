import { profile } from '../data'

const Mail = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
)
export default function Contact() {
  const social = [['LinkedIn', profile.linkedin], ['Behance', profile.behance]].filter(([, u]) => u)
  return (
    <section id="contact" className="scroll-mt-16 bg-ink py-24 text-center text-white sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">Have a project in mind? Let’s talk.</h2>
        <a href={`mailto:${profile.email}`} className="group mt-10 inline-flex max-w-full items-center gap-3 rounded-full border border-white/25 px-5 py-3 transition-colors hover:border-white hover:bg-white/10 sm:px-7">
          <Mail />
          <span className="break-all text-base sm:text-xl">{profile.email}</span>
        </a>
        <div className="mt-6">
          <a href={`mailto:${profile.email}`} className="inline-block rounded-full bg-white px-9 py-4 font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum hover:text-white">Contact Me</a>
        </div>
        {social.length > 0 && (
          <div className="mt-8 flex justify-center gap-6">
            {social.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white/70">{l}</a>)}
          </div>
        )}
        <p className="mt-20 text-sm text-white/50">© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
      </div>
    </section>
  )
}
