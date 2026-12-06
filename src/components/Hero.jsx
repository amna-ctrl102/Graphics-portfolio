import { profile } from "../data";

const btn =
  "rounded-full px-8 py-4 font-medium transition-all duration-300 hover:-translate-y-0.5";
const rise = (d) => ({ animationDelay: `${d}s` });

function Art() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label="Abstract composition of shapes, a pen-tool curve and a type sample"
    >
      <defs>
        <linearGradient id="gPlum" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a01f5e" />
          <stop offset="1" stopColor="#f0758f" />
        </linearGradient>
        <linearGradient id="gInk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#18213a" />
          <stop offset="1" stopColor="#40508a" />
        </linearGradient>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#18213a" opacity=".35" />
        </pattern>
      </defs>
      <rect x="360" y="20" width="120" height="120" fill="url(#dots)" />
      <g className="float" style={{ animationDelay: "-2s" }}>
        <g className="hv">
          <circle cx="290" cy="220" r="150" fill="url(#gPlum)" />
        </g>
      </g>
      <g transform="rotate(-8 185 345)">
        <g className="float" style={{ animationDelay: "-4s" }}>
          <g className="hv">
            <rect
              x="90"
              y="250"
              width="190"
              height="190"
              rx="30"
              fill="url(#gInk)"
            />
            <text
              x="118"
              y="378"
              fontSize="92"
              fill="#fff"
              fontFamily="Bricolage Grotesque, sans-serif"
              fontWeight="700"
            >
              Aa
            </text>
          </g>
        </g>
      </g>
      <g className="float" style={{ animationDelay: "-1s" }}>
        <g className="hv">
          <path d="M340 440a70 70 0 0 1 140 0z" fill="#f2b134" />
        </g>
      </g>
      <g fill="none" stroke="#18213a" strokeWidth="1.5">
        <path
          d="M40 150 140 40M300 160 260 40M300 160 340 280M470 250 440 330"
          opacity=".7"
        />
        <g fill="#fff">
          <circle cx="140" cy="40" r="5" />
          <circle cx="260" cy="40" r="5" />
          <circle cx="340" cy="280" r="5" />
          <circle cx="440" cy="330" r="5" />
        </g>
        <path
          className="draw"
          pathLength="1000"
          strokeWidth="3.5"
          strokeLinecap="round"
          d="M40 150C140 40 260 40 300 160S440 330 470 250"
        />
        <g fill="#fff">
          <rect x="33" y="143" width="14" height="14" />
          <rect x="293" y="153" width="14" height="14" />
          <rect x="463" y="243" width="14" height="14" />
        </g>
      </g>
      <g stroke="#fff" strokeWidth="3">
        <circle cx="60" cy="470" r="14" fill="#a01f5e" />
        <circle cx="96" cy="470" r="14" fill="#18213a" />
        <circle cx="132" cy="470" r="14" fill="#f2b134" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-12 lg:pb-28 lg:pt-40"
    >
      <div
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-plum/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="text-center lg:col-span-6 lg:text-left">
        <p className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-4 py-2 text-sm text-mute rise">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-plum"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {profile.location}
        </p>
        <h1
          className="mt-6 font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl xl:text-8xl rise"
          style={rise(0.1)}
        >
          {profile.name}
        </h1>
        <p
          className="mt-4 font-display text-2xl text-plum sm:text-3xl rise"
          style={rise(0.2)}
        >
          {profile.title}
        </p>
        <p
          className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-mute lg:mx-0 sm:text-xl rise"
          style={rise(0.3)}
        >
          I turn ideas into logos, posters, mockups and menus with clear shapes,
          considered type and colour that stays in the mind.
        </p>
        <div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start rise"
          style={rise(0.4)}
        >
          <a
            href="#work"
            className={`${btn} w-full bg-ink text-white hover:bg-plum sm:w-auto`}
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className={`${btn} w-full border border-ink/25 hover:border-plum hover:text-plum sm:w-auto`}
          >
            Contact Me
          </a>
        </div>
      </div>
      <div
        className="mx-auto w-full max-w-md sm:max-w-lg lg:col-span-6 rise hidden lg:block"
        style={rise(0.3)}
      >
        <Art />
      </div>
    </section>
  );
}
