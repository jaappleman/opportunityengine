
const pillars = [
  {
    number: "01",
    name: "IGNITION",
    description: "Discover your direction, define your goals, and find your next opportunity.",
    color: "border-orange-400",
    accent: "text-orange-400",
  },
  {
    number: "02",
    name: "BUILD",
    description: "Develop practical skills, strengthen your portfolio, and expand your capabilities.",
    color: "border-blue-400",
    accent: "text-blue-400",
  },
  {
    number: "03",
    name: "CONNECT",
    description: "Meet industry professionals, engage with alumni, and grow your network.",
    color: "border-amber-300",
    accent: "text-amber-300",
  },
  {
    number: "04",
    name: "ACCELERATE",
    description: "Take on challenges, collaborate, innovate, and turn ideas into action.",
    color: "border-purple-400",
    accent: "text-purple-400",
  },
  {
    number: "05",
    name: "SHOWCASE",
    description: "Share your work, celebrate accomplishments, and make your talent visible.",
    color: "border-emerald-400",
    accent: "text-emerald-400",
  },
];

const navigation = [
  "Home",
  "Events",
  "Radar",
  "Build",
  "Connect",
  "Showcase",
  "About",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* Navigation */}
      

      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(120,180,230,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(120,180,230,0.5)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-32">
          <div>
            <p className="mb-6 font-mono text-xs tracking-[0.35em] text-orange-400">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h1 className="max-w-3xl text-5xl leading-[1.08] font-bold tracking-tight md:text-7xl">
              Turn Potential
              <span className="block text-blue-300">
                into Momentum.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              Discover opportunities. Build your skills. Connect with
              your industry. Create the future you're working toward.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#pillars"
                className="rounded-md bg-orange-400 px-7 py-4 text-sm font-bold tracking-wide text-[#101F35] transition-colors hover:bg-orange-300"
              >
                EXPLORE THE ENGINE →
              </a>
              <a
                href="#events"
                className="rounded-md border border-white/25 px-7 py-4 text-sm font-semibold transition-colors hover:border-blue-300 hover:text-blue-300"
              >
                FIND OPPORTUNITIES
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-full border border-blue-400/20" />
            <div className="absolute -inset-10 rounded-full border border-blue-400/10" />

            <div className="relative rounded-2xl border border-blue-300/30 bg-[#182E4B] p-8 shadow-2xl shadow-black/30">
              <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
                OPPORTUNITY ENGINE / SYSTEM 001
              </p>

              <div className="my-10 flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-orange-400/70 shadow-[0_0_50px_rgba(233,148,57,0.15)]">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-300/50">
                    <span className="text-4xl font-bold tracking-tighter text-orange-400">
                      OE
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-slate-400">DISCOVER</span>
                  <span className="text-orange-400">01 / RADAR</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-slate-400">DEVELOP</span>
                  <span className="text-blue-300">02 / BUILD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">ADVANCE</span>
                  <span className="text-amber-300">03 / CONNECT</span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center font-mono text-[10px] tracking-[0.3em] text-slate-500">
              POTENTIAL → ACTION → MOMENTUM
            </p>
          </div>
        </div>
      </section>

      {/* Five Pillars */}
      <section id="pillars" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-orange-400">
            THE OPPORTUNITY FRAMEWORK
          </p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Five Pillars.
            <span className="block text-blue-300">One Direction.</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-300">
            Every opportunity is a chance to move forward. Explore the
            five pillars designed to turn your ambition into action.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className={`rounded-xl border border-white/10 border-t-2 ${pillar.color} bg-[#182E4B] p-7 transition-transform hover:-translate-y-1`}
            >
              <p className={`font-mono text-xs ${pillar.accent}`}>
                PILLAR / {pillar.number}
              </p>
              <h3 className="mt-6 text-2xl font-bold tracking-wide">
                {pillar.name}
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                {pillar.description}
              </p>
              <p className={`mt-7 font-mono text-xs ${pillar.accent}`}>
                EXPLORE →
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Events */}
      <section
        id="events"
        className="border-y border-white/10 bg-[#182E4B] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            THE EVENT CIRCUIT
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Your next opportunity is out there.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Industry events, creative workshops, networking experiences,
            professional development, and opportunities to grow.
          </p>
          <div className="mt-8">
            <span className="inline-block rounded-md border border-blue-300/40 px-5 py-3 font-mono text-xs tracking-wider text-blue-300">
              UPCOMING OPPORTUNITIES / COMING SOON
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 text-sm text-slate-400 md:flex-row">
        <div>
          <p className="font-bold tracking-wider text-[#F4F0E5]">
            OPPORTUNITY ENGINE
          </p>
          <p className="mt-2 text-xs">
            Turn Potential into Momentum.
          </p>
        </div>
        <p className="text-xs">
          A platform for discovery, development, and connection.
        </p>
      </footer>
    </main>
  );
}
