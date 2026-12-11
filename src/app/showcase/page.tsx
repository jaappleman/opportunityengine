
export default function ShowcasePage() {
  const projects = [
    {
      number: "01",
      category: "DIGITAL DESIGN",
      title: "Beyond the Interface",
      description:
        "An exploration of how thoughtful interface design can make complex digital experiences feel intuitive and human.",
      disciplines: ["UX DESIGN", "UI DESIGN", "PROTOTYPING"],
      accent: "text-blue-300",
      border: "border-blue-300/25",
      visual: "from-blue-500/30 via-blue-900/20 to-[#101F35]",
      mark: "01",
      shape: "rounded-[40%_60%_60%_40%]",
    },
    {
      number: "02",
      category: "CREATIVE TECHNOLOGY",
      title: "Signals of Tomorrow",
      description:
        "A visual experiment combining technology, motion, and interaction into a new digital storytelling concept.",
      disciplines: ["CREATIVE CODE", "MOTION", "INTERACTION"],
      accent: "text-cyan-300",
      border: "border-cyan-300/25",
      visual: "from-cyan-500/30 via-blue-900/20 to-[#101F35]",
      mark: "02",
      shape: "rounded-full",
    },
    {
      number: "03",
      category: "FILM & MEDIA",
      title: "A Different Perspective",
      description:
        "A short-form storytelling concept exploring how framing, sound, and editing can change the meaning of a moment.",
      disciplines: ["FILM", "EDITING", "STORY"],
      accent: "text-orange-400",
      border: "border-orange-400/25",
      visual: "from-orange-500/30 via-amber-900/20 to-[#101F35]",
      mark: "03",
      shape: "rounded-[48%_48%_12%_12%]",
    },
    {
      number: "04",
      category: "BRAND & IDENTITY",
      title: "Made of Momentum",
      description:
        "A brand identity study built around movement, bold typography, and a flexible visual system.",
      disciplines: ["BRANDING", "TYPOGRAPHY", "ART DIRECTION"],
      accent: "text-yellow-300",
      border: "border-yellow-300/25",
      visual: "from-yellow-500/25 via-orange-900/20 to-[#101F35]",
      mark: "04",
      shape: "rounded-[12%_12%_45%_45%]",
    },
    {
      number: "05",
      category: "GAME DEVELOPMENT",
      title: "Worlds in Progress",
      description:
        "A game concept focused on environmental storytelling, world-building, and meaningful player discovery.",
      disciplines: ["GAME DESIGN", "WORLD BUILDING", "3D"],
      accent: "text-emerald-300",
      border: "border-emerald-300/25",
      visual: "from-emerald-500/25 via-teal-900/20 to-[#101F35]",
      mark: "05",
      shape: "rounded-[30%_70%_35%_65%]",
    },
    {
      number: "06",
      category: "PHOTOGRAPHY",
      title: "The Everyday Archive",
      description:
        "A visual collection finding unexpected compositions, patterns, and stories in everyday environments.",
      disciplines: ["PHOTOGRAPHY", "COMPOSITION", "VISUAL STORY"],
      accent: "text-pink-300",
      border: "border-pink-300/25",
      visual: "from-pink-500/25 via-purple-900/20 to-[#101F35]",
      mark: "06",
      shape: "rounded-[20%_20%_20%_20%]",
    },
  ];

  const disciplines = [
    ["01", "DESIGN", "Interfaces, branding, illustration, and visual systems."],
    ["02", "TECHNOLOGY", "Development, interactive experiences, and experimentation."],
    ["03", "MEDIA", "Film, photography, animation, sound, and storytelling."],
    ["04", "GAMES", "Game design, interactive worlds, and digital play."],
    ["05", "CREATIVE BUSINESS", "Ideas, products, strategy, and entrepreneurial thinking."],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* BLUEPRINT GRID */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.035]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(#8CB9E8 1px, transparent 1px), linear-gradient(90deg, #8CB9E8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                  OPPORTUNITY ENGINE / SHOWCASE
                </p>
              </div>

              <h1 className="text-6xl font-black leading-[0.9] tracking-tight sm:text-8xl lg:text-9xl">
                MAKE
                <br />
                YOUR
                <br />
                <span className="text-orange-400">MARK.</span>
              </h1>

              <p className="mt-9 max-w-xl text-lg leading-8 text-slate-300">
                Every project starts somewhere. Every finished piece tells a
                story. This is where ideas, experiments, creative work, and
                growing talent step into the spotlight.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#gallery"
                  className="bg-orange-400 px-7 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
                >
                  ENTER THE GALLERY ↘
                </a>
                <a
                  href="#portfolio"
                  className="border border-white/20 px-7 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
                >
                  PORTFOLIO FORGE
                </a>
              </div>
            </div>

            {/* SPOTLIGHT ARTWORK */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative aspect-[4/5] overflow-hidden border border-orange-400/25 bg-[#182E4B]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(233,148,57,0.3),transparent_55%)]" />
                <div className="absolute left-1/2 top-[42%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-300/30" />
                <div className="absolute left-1/2 top-[42%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/30" />
                <div className="absolute left-1/2 top-[42%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-orange-300/50" />
                <div className="absolute left-1/2 top-[42%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400/20 shadow-[0_0_80px_rgba(233,148,57,0.4)]" />
                <div className="absolute left-1/2 top-[42%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300" />

                <div className="absolute left-6 top-6 font-mono text-[10px] tracking-[0.25em] text-orange-300">
                  SPOTLIGHT / 001
                </div>
                <div className="absolute right-6 top-6 font-mono text-[10px] text-blue-300">
                  EXHIBITION
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#101F35] via-[#101F35]/90 to-transparent p-7 pt-24">
                  <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
                    THE CREATIVE PROCESS
                  </p>
                  <h2 className="mt-3 text-3xl font-black">
                    IDEAS IN MOTION.
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Imagine. Experiment. Create. Repeat.
                  </p>
                </div>

                <div className="absolute bottom-28 right-7 h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_18px_rgba(147,197,253,0.8)]" />
                <div className="absolute bottom-40 left-8 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(233,148,57,0.8)]" />
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-500">
                <span>CREATIVE WORK / UNLIMITED DIRECTIONS</span>
                <span className="text-orange-400">EST. 001</span>
              </div>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 border border-white/10 sm:grid-cols-4">
            {[
              ["01", "CREATE"],
              ["02", "EXPERIMENT"],
              ["03", "PRESENT"],
              ["04", "GROW"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="border-r border-white/10 p-5 last:border-r-0"
              >
                <p className="font-mono text-xs text-orange-400">{number}</p>
                <p className="mt-2 text-sm font-bold tracking-[0.2em]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY INTRO */}
      <section id="gallery" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
                THE EXHIBITION / 001
              </p>
              <h2 className="mt-5 text-4xl font-black sm:text-6xl">
                THE GALLERY<span className="text-orange-400">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              A collection of creative directions, project concepts, and
              disciplines. Different ways to turn curiosity into craft.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {["ALL WORK", "DESIGN", "TECHNOLOGY", "MEDIA", "GAMES", "PHOTOGRAPHY"].map(
              (filter, index) => (
                <span
                  key={filter}
                  className={`border px-4 py-2 font-mono text-[10px] tracking-widest ${
                    index === 0
                      ? "border-orange-400 bg-orange-400 text-[#101F35]"
                      : "border-white/15 text-slate-400"
                  }`}
                >
                  {filter}
                </span>
              )
            )}
          </div>

          {/* PROJECT GRID */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className={`group overflow-hidden border ${project.border} bg-[#182E4B] transition duration-300 hover:-translate-y-1`}
              >
                <div
                  className={`relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-gradient-to-br ${project.visual}`}
                >
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="h-full w-full"
                      style={{
                        backgroundImage:
                          "linear-gradient(#A8C9EA 1px, transparent 1px), linear-gradient(90deg, #A8C9EA 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />
                  </div>
                  <div
                    className={`relative flex h-40 w-40 items-center justify-center border border-white/30 bg-white/5 backdrop-blur-sm transition duration-500 group-hover:rotate-12 group-hover:scale-110 ${project.shape}`}
                  >
                    <span className="font-mono text-5xl font-black text-white/80">
                      {project.mark}
                    </span>
                  </div>
                  <span className="absolute left-5 top-5 font-mono text-[10px] tracking-widest text-white/60">
                    PROJECT / {project.number}
                  </span>
                  <span className="absolute bottom-5 right-5 font-mono text-[9px] tracking-widest text-white/60">
                    CONCEPT ART
                  </span>
                </div>

                <div className="p-6">
                  <p className={`font-mono text-[10px] tracking-[0.2em] ${project.accent}`}>
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-xl font-black">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.disciplines.map((discipline) => (
                      <span
                        key={discipline}
                        className="border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500"
                      >
                        {discipline}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 border border-dashed border-white/15 p-5 text-center font-mono text-[10px] tracking-widest text-slate-500">
            CONCEPT GALLERY / EXAMPLE PROJECTS / NOT USER SUBMISSIONS
          </p>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="border-y border-white/10 bg-[#142640] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                CREATIVE TERRITORIES
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                DIFFERENT
                <br />
                DISCIPLINES.
                <br />
                <span className="text-orange-400">ONE STAGE.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
                Creative work doesn't fit inside one box. Showcase is designed
                to celebrate the full range of skills, perspectives, and
                disciplines that shape today's creative industries.
              </p>
            </div>

            <div className="border-t border-white/10">
              {disciplines.map(([number, title, description]) => (
                <div
                  key={number}
                  className="grid gap-3 border-b border-white/10 py-6 sm:grid-cols-[60px_1fr_1.2fr] sm:items-center"
                >
                  <span className="font-mono text-xs text-orange-400">
                    {number}
                  </span>
                  <h3 className="font-bold tracking-widest">{title}</h3>
                  <p className="text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT STORY */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-14">
            <p className="font-mono text-xs tracking-[0.3em] text-cyan-300">
              BEHIND THE WORK / 002
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              SHOW THE THINKING.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              The finished project is only part of the story. The research,
              decisions, experiments, and lessons along the way matter too.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["01", "THE CHALLENGE", "What problem, question, or creative opportunity started the project?"],
              ["02", "THE APPROACH", "What ideas, research, and decisions shaped the direction?"],
              ["03", "THE PROCESS", "What tools, techniques, and experiments brought the work to life?"],
              ["04", "THE TAKEAWAY", "What changed, what worked, and what would you explore next?"],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="border border-white/10 bg-[#182E4B] p-7 md:p-9"
              >
                <p className="font-mono text-xs text-cyan-300">
                  PROJECT STORY / {number}
                </p>
                <h3 className="mt-6 text-xl font-black tracking-wide">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO FORGE */}
      <section
        id="portfolio"
        className="border-y border-white/10 bg-[#142640] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-yellow-300">
                PORTFOLIO FORGE / 003
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
                TURN YOUR
                <br />
                WORK INTO
                <br />
                <span className="text-yellow-300">YOUR STORY.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
                Your portfolio is more than a folder of finished projects. It's
                a record of how you think, what you can do, and where you're
                headed.
              </p>
              <a
                href="/build#portfolio-forge"
                className="mt-9 inline-flex items-center gap-3 border border-yellow-300/40 px-6 py-4 text-xs font-bold tracking-widest text-yellow-300 transition hover:bg-yellow-300 hover:text-[#101F35]"
              >
                EXPLORE BUILD RESOURCES ↗
              </a>
            </div>

            {/* PORTFOLIO MOCKUP */}
            <div className="border border-blue-300/20 bg-[#101F35] p-5 shadow-2xl md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] tracking-widest text-blue-300">
                  PORTFOLIO / SAMPLE LAYOUT
                </span>
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-orange-400" />
                  <span className="h-2 w-2 rounded-full bg-blue-300" />
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                </div>
              </div>

              <div className="py-9">
                <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
                  CREATIVE PORTFOLIO
                </p>
                <h3 className="mt-4 text-4xl font-black leading-none">
                  YOUR NAME
                  <br />
                  <span className="text-blue-300">YOUR WORK.</span>
                </h3>
                <p className="mt-4 max-w-xs text-xs leading-6 text-slate-500">
                  Designer. Creator. Problem solver. A collection of ideas made
                  real.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-500/30 to-[#182E4B]">
                  <span className="font-mono text-2xl text-blue-200">01</span>
                </div>
                <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-orange-500/30 to-[#182E4B]">
                  <span className="font-mono text-2xl text-orange-200">02</span>
                </div>
                <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-cyan-500/30 to-[#182E4B]">
                  <span className="font-mono text-2xl text-cyan-200">03</span>
                </div>
                <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-white/20">
                  <span className="font-mono text-xs tracking-widest text-slate-500">
                    ADD PROJECT +
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4 font-mono text-[9px] tracking-widest text-slate-600">
                INTRODUCTION / SELECTED WORK / PROCESS / CONTACT
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREATOR SPOTLIGHT */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="border border-orange-400/20 bg-[#182E4B] p-8 md:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[0.35fr_1fr]">
              <div className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center overflow-hidden border border-orange-400/30 bg-[#101F35]">
                <div className="absolute h-52 w-52 rounded-full border border-orange-400/20" />
                <div className="absolute h-36 w-36 rounded-full border border-blue-300/30" />
                <div className="absolute h-20 w-20 rounded-full bg-orange-400/15 shadow-[0_0_60px_rgba(233,148,57,0.2)]" />
                <span className="relative font-mono text-5xl font-black text-orange-300">
                  001
                </span>
              </div>

              <div>
                <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                  CREATOR SPOTLIGHT / FUTURE FEATURE
                </p>
                <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                  THE NEXT
                  <br />
                  STORY COULD
                  <br />
                  <span className="text-orange-400">BE YOURS.</span>
                </h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
                  A dedicated space to highlight emerging creators, student
                  projects, creative breakthroughs, and the people behind the
                  work. Every great portfolio starts with a first project.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {["CREATORS", "PROJECTS", "PROCESS", "PERSPECTIVES"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 px-3 py-2 font-mono text-[9px] tracking-widest text-slate-400"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-blue-300/20 py-24">
        <div className="absolute inset-0 bg-[#182E4B]" />
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-orange-400/10" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border border-blue-300/10" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            OPPORTUNITY ENGINE / SHOWCASE
          </p>
          <h2 className="mt-6 max-w-4xl text-5xl font-black leading-tight sm:text-7xl">
            DON'T JUST
            <br />
            TALK ABOUT
            <br />
            <span className="text-orange-400">WHAT'S POSSIBLE.</span>
            <br />
            SHOW IT.
          </h2>
          <p className="mt-8 max-w-xl text-base leading-8 text-slate-400">
            Make the work. Tell the story. Share what you discover. Your next
            opportunity might begin with something you create today.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/build"
              className="bg-orange-400 px-6 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
            >
              START BUILDING ↗
            </a>
            <a
              href="/connect"
              className="border border-white/20 px-6 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
            >
              FIND YOUR CREW ↗
            </a>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] tracking-widest text-slate-500">
            <span>SHOWCASE / THE SPOTLIGHT</span>
            <span>TURN POTENTIAL INTO MOMENTUM.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
