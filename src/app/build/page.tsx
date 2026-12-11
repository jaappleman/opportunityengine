"use client";

const stations = [
  {
    number: "01",
    name: "Toolkit",
    code: "TOOLS / SOFTWARE",
    description:
      "Discover the software, platforms, and creative tools used across today's industries.",
    color: "text-blue-300",
    border: "border-blue-300/30",
    glow: "bg-blue-400/10",
    href: "#toolkit",
  },
  {
    number: "02",
    name: "Learning Lab",
    code: "LEARN / EXPLORE",
    description:
      "Explore tutorials, courses, guided learning, and new ways to develop your skills.",
    color: "text-cyan-300",
    border: "border-cyan-300/30",
    glow: "bg-cyan-400/10",
    href: "#learning-lab",
  },
  {
    number: "03",
    name: "Project Blueprints",
    code: "PRACTICE / CREATE",
    description:
      "Put your knowledge to work with project prompts, creative briefs, and challenges.",
    color: "text-orange-300",
    border: "border-orange-300/30",
    glow: "bg-orange-400/10",
    href: "#blueprints",
  },
  {
    number: "04",
    name: "Skill Tree",
    code: "SKILLS / PATHWAYS",
    description:
      "Explore the skills behind different careers and discover what you can build next.",
    color: "text-yellow-300",
    border: "border-yellow-300/30",
    glow: "bg-yellow-400/10",
    href: "#skill-tree",
  },
  {
    number: "05",
    name: "Portfolio Forge",
    code: "SHOW YOUR WORK",
    description:
      "Transform experiments, personal projects, and new skills into portfolio pieces.",
    color: "text-emerald-300",
    border: "border-emerald-300/30",
    glow: "bg-emerald-400/10",
    href: "#portfolio-forge",
  },
];

const learningTracks = [
  {
    label: "DESIGN",
    title: "Visual & Experience Design",
    skills: "UI/UX · Typography · Branding · Visual Systems",
    color: "border-orange-400",
  },
  {
    label: "TECHNOLOGY",
    title: "Development & Emerging Tech",
    skills: "Web Development · AI · Programming · Prototyping",
    color: "border-blue-400",
  },
  {
    label: "MEDIA",
    title: "Digital Media & Production",
    skills: "Video · Animation · Audio · Storytelling",
    color: "border-purple-400",
  },
  {
    label: "CAREER",
    title: "Professional & Career Skills",
    skills: "Communication · Leadership · Collaboration · Strategy",
    color: "border-emerald-400",
  },
];

function StationCard({
  station,
}: {
  station: (typeof stations)[number];
}) {
  return (
    <a
      href={station.href}
      className={`group relative flex min-h-[230px] flex-col justify-between overflow-hidden border ${station.border} bg-[#142640] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1b3150]`}
    >
      <div
        className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${station.glow} blur-3xl transition-all duration-300 group-hover:scale-150`}
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className={`font-mono text-xs tracking-[0.2em] ${station.color}`}>
            STATION {station.number}
          </span>
          <span className="text-slate-500 transition-colors group-hover:text-white">
            ↗
          </span>
        </div>

        <p className="mt-7 font-mono text-[10px] tracking-[0.22em] text-slate-500">
          {station.code}
        </p>

        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F0E5]">
          {station.name}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          {station.description}
        </p>
      </div>

      <div className="relative mt-7 flex items-center gap-3">
        <span
          className={`h-px w-8 transition-all group-hover:w-14 ${station.glow.replace("bg-", "bg-")}`}
        />
        <span className="font-mono text-[10px] tracking-widest text-slate-500 transition-colors group-hover:text-[#F4F0E5]">
          ENTER STATION
        </span>
      </div>
    </a>
  );
}

export default function BuildPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* HERO */}
      <section className="relative border-b border-blue-300/10">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#8DBBEB 1px, transparent 1px), linear-gradient(90deg, #8DBBEB 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                  OPPORTUNITY ENGINE / BUILD SYSTEM
                </p>
              </div>

              <h1 className="mt-8 text-6xl font-black leading-[0.95] tracking-tight md:text-8xl">
                BUILD
                <span className="block text-blue-300">YOUR EDGE.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                Ideas are the starting point. Skills are the engine. Step inside
                the workshop and start building the capabilities that move you
                forward.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#stations"
                  className="border border-orange-400 bg-orange-400 px-7 py-4 text-xs font-bold tracking-widest text-[#101F35] transition-colors hover:bg-transparent hover:text-orange-400"
                >
                  EXPLORE THE WORKSHOP ↓
                </a>

                <a
                  href="#blueprints"
                  className="border border-white/15 px-7 py-4 text-xs font-bold tracking-widest text-[#F4F0E5] transition-colors hover:border-blue-300 hover:text-blue-300"
                >
                  START A PROJECT
                </a>
              </div>

              <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    THE MISSION
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Learn something. Make something. Grow.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    THE METHOD
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Explore → Practice → Create
                  </p>
                </div>
              </div>
            </div>

            {/* Blueprint graphic */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 bg-blue-400/5 blur-3xl" />

              <div className="relative border border-blue-300/20 bg-[#13243C]/80 p-5">
                <div className="flex items-center justify-between border-b border-blue-300/15 pb-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-blue-300">
                    WORKSHOP / SCHEMATIC 001
                  </span>
                  <span className="font-mono text-[10px] text-orange-400">
                    BUILD ACTIVE
                  </span>
                </div>

                <div className="relative flex aspect-square items-center justify-center overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(#8DBBEB 1px, transparent 1px), linear-gradient(90deg, #8DBBEB 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  <svg
                    viewBox="0 0 400 400"
                    className="relative w-full"
                    fill="none"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="160"
                      stroke="#6FA9DF"
                      strokeOpacity=".25"
                      strokeDasharray="3 8"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="125"
                      stroke="#6FA9DF"
                      strokeOpacity=".35"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="85"
                      stroke="#6FA9DF"
                      strokeOpacity=".45"
                      strokeDasharray="6 6"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="48"
                      stroke="#E99439"
                      strokeOpacity=".8"
                    />
                    <path
                      d="M200 32V368M32 200H368M80 80L320 320M320 80L80 320"
                      stroke="#6FA9DF"
                      strokeOpacity=".2"
                    />
                    <path
                      d="M200 115L237 179L309 200L237 221L200 285L163 221L91 200L163 179Z"
                      stroke="#8DBBEB"
                      strokeWidth="1.5"
                      strokeOpacity=".7"
                    />
                    <path
                      d="M200 150L250 200L200 250L150 200Z"
                      fill="#6FA9DF"
                      fillOpacity=".08"
                      stroke="#E99439"
                      strokeOpacity=".7"
                    />
                    <circle cx="200" cy="200" r="9" fill="#E99439" />
                    <circle cx="200" cy="115" r="4" fill="#8DBBEB" />
                    <circle cx="309" cy="200" r="4" fill="#E99439" />
                    <circle cx="91" cy="200" r="4" fill="#8DBBEB" />
                    <circle cx="200" cy="285" r="4" fill="#8DBBEB" />
                  </svg>

                  <div className="absolute left-3 top-6 font-mono text-[9px] text-blue-300/60">
                    X: 001
                  </div>
                  <div className="absolute bottom-6 right-3 font-mono text-[9px] text-blue-300/60">
                    Y: 002
                  </div>
                  <div className="absolute bottom-3 left-3 font-mono text-[9px] tracking-widest text-orange-300">
                    POTENTIAL / IN MOTION
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-blue-300/15 pt-4">
                  <div>
                    <p className="font-mono text-[9px] text-slate-500">MODE</p>
                    <p className="mt-1 text-xs text-blue-300">LEARN</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-slate-500">SYSTEM</p>
                    <p className="mt-1 text-xs text-orange-300">CREATE</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-slate-500">OUTPUT</p>
                    <p className="mt-1 text-xs text-emerald-300">GROWTH</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] text-slate-600">
                FIG 01 / THE POTENTIAL ENGINE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATIONS */}
      <section id="stations" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-blue-300">
              BUILD SYSTEM / MODULES
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Choose your station.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Every station is designed to move you from curiosity to capability.
              Choose a starting point and get to work.
            </p>
          </div>

          <div className="border border-white/10 px-4 py-3 font-mono text-xs text-slate-500">
            05 MODULES / 01 WORKSHOP
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stations.map((station) => (
            <StationCard key={station.number} station={station} />
          ))}
        </div>
      </section>

      {/* LEARNING TRACKS */}
      <section className="border-y border-white/10 bg-[#13243C]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-[0.25em] text-orange-400">
              PATHWAYS / SKILL DEVELOPMENT
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Where do you want to grow?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Careers aren't one-dimensional. Explore different disciplines,
              combine skills, and create your own direction.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {learningTracks.map((track) => (
              <div
                key={track.label}
                className={`border-l-2 ${track.color} border border-white/10 bg-[#101F35] p-6 transition-colors hover:bg-[#182E4B]`}
              >
                <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
                  {track.label} TRACK
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
                  {track.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {track.skills}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT BLUEPRINTS */}
      <section id="blueprints" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-orange-400">
              PROJECT BLUEPRINTS / FIELD WORK
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight">
              Don't just learn it.
              <span className="block text-orange-300">Build it.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-400">
              The best way to develop a skill is to put it into action. Project
              Blueprints will turn concepts into creative briefs, experiments, and
              hands-on challenges you can make your own.
            </p>
          </div>

          <div className="relative border border-orange-300/20 bg-[#182E4B] p-7 md:p-9">
            <div className="absolute right-0 top-0 h-1 w-24 bg-orange-400" />
            <p className="font-mono text-xs tracking-[0.2em] text-orange-300">
              BLUEPRINT / 001
            </p>
            <h3 className="mt-5 text-2xl font-bold">The Creator Challenge</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Pick a skill. Solve a problem. Create something that didn't exist
              before you started.
            </p>

            <div className="mt-7 space-y-4">
              {[
                ["01", "Choose a skill to explore"],
                ["02", "Find a problem or creative prompt"],
                ["03", "Make your first version"],
                ["04", "Refine, reflect, and document"],
              ].map(([number, step]) => (
                <div
                  key={number}
                  className="flex items-center gap-4 border-b border-white/10 pb-4"
                >
                  <span className="font-mono text-xs text-orange-400">
                    {number}
                  </span>
                  <p className="text-sm text-[#F4F0E5]">{step}</p>
                </div>
              ))}
            </div>

            <a
              href="#portfolio-forge"
              className="mt-7 inline-block text-xs font-bold tracking-widest text-orange-300 transition-colors hover:text-orange-200"
            >
              YOUR OUTPUT STARTS HERE ↗
            </a>
          </div>
        </div>
      </section>

      {/* PORTFOLIO FORGE */}
      <section id="portfolio-forge" className="border-y border-blue-300/10 bg-[#13243C]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-emerald-300">
                PORTFOLIO FORGE / OUTPUT
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Make your growth
                <span className="block text-emerald-300">visible.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-400">
                Every project tells a story about what you can do. Document the
                process, capture your thinking, show the outcome, and give your
                skills something tangible to stand on.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["PROJECT", "PROCESS", "OUTCOME", "REFLECTION"].map((item) => (
                  <span
                    key={item}
                    className="border border-emerald-300/20 px-4 py-2 font-mono text-[10px] tracking-widest text-emerald-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-emerald-300/20 bg-[#101F35] p-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs tracking-widest text-emerald-300">
                  PORTFOLIO ENTRY / TEMPLATE
                </p>
                <span className="text-emerald-300">✳</span>
              </div>

              <div className="mt-7 space-y-5">
                <div className="border border-white/10 p-4">
                  <p className="font-mono text-[10px] text-slate-500">
                    PROJECT TITLE
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Give your creation a name.
                  </p>
                </div>
                <div className="border border-white/10 p-4">
                  <p className="font-mono text-[10px] text-slate-500">
                    SKILLS USED
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    What did you learn or apply?
                  </p>
                </div>
                <div className="border border-white/10 p-4">
                  <p className="font-mono text-[10px] text-slate-500">
                    THE RESULT
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Show what you made and what you discovered.
                  </p>
                </div>
              </div>

              <div className="mt-5 border border-emerald-300/10 bg-emerald-300/5 p-4">
                <p className="text-xs leading-6 text-emerald-200/70">
                  Your first project doesn't have to be perfect. It has to be
                  yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

  {/* TOOLKIT */}
  <section id="toolkit" className="mx-auto max-w-7xl px-6 py-20">
    <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="font-mono text-xs tracking-[0.25em] text-blue-300">
          TOOLKIT / EQUIPMENT
        </p>
        <h2 className="mt-3 text-3xl font-bold">Know your tools.</h2>
        <p className="mt-4 leading-7 text-slate-400">
          The right tools can help bring an idea to life. Explore creative
          platforms, software, and technology as you discover what fits your
          workflow.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["DESIGN", "Design & Prototyping"],
          ["DEVELOPMENT", "Code & Web Tools"],
          ["MEDIA", "Audio & Video"],
          ["EMERGING TECH", "AI & Innovation"],
        ].map(([label, title]) => (
          <div
            key={label}
            className="border border-blue-300/15 bg-[#182E4B] p-5 transition-colors hover:border-blue-300/40"
          >
            <p className="font-mono text-[10px] tracking-widest text-blue-300">
              {label}
            </p>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-2 text-xs text-slate-500">
              TOOL CATEGORY / EXPLORATION
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* LEARNING LAB */}
  <section id="learning-lab" className="border-t border-white/10 bg-[#13243C]">
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs tracking-[0.25em] text-cyan-300">
            LEARNING LAB / KNOWLEDGE
          </p>
          <h2 className="mt-3 text-3xl font-bold">Stay curious.</h2>
          <p className="mt-4 leading-7 text-slate-400">
            Growth doesn't have a single classroom. Find learning opportunities
            across the internet, follow your curiosity, and keep expanding your
            toolkit.
          </p>
        </div>

        <div className="grid gap-3">
          {[
            ["01", "Tutorials & Walkthroughs", "LEARN BY FOLLOWING"],
            ["02", "Courses & Certifications", "STRUCTURED LEARNING"],
            ["03", "Documentation & Guides", "LEARN BY EXPLORING"],
            ["04", "Community Knowledge", "LEARN FROM OTHERS"],
          ].map(([number, title, subtitle]) => (
            <div
              key={number}
              className="flex items-center gap-5 border border-cyan-300/15 bg-[#101F35] p-5"
            >
              <span className="font-mono text-sm text-cyan-300">{number}</span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 font-mono text-[9px] tracking-widest text-slate-500">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>

  {/* SKILL TREE */}
  <section id="skill-tree" className="mx-auto max-w-7xl px-6 py-20">
    <div className="border border-yellow-300/20 bg-[#182E4B] p-8 md:p-12">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs tracking-[0.25em] text-yellow-300">
            SKILL TREE / DEVELOPMENT MAP
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Every skill opens a new door.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            Careers evolve. Skills overlap. A combination of creative, technical,
            and professional capabilities can lead you somewhere entirely
            unexpected. Build your own combination.
          </p>
        </div>

        <div className="flex h-28 w-28 items-center justify-center border border-yellow-300/30 bg-yellow-300/5">
          <div className="text-center">
            <span className="text-3xl text-yellow-300">⌘</span>
            <p className="mt-2 font-mono text-[9px] tracking-widest text-yellow-300">
              EXPAND
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {[
          ["FOUNDATION", "Communication · Research · Problem Solving"],
          ["SPECIALIZATION", "Design · Code · Production · Strategy"],
          ["COMBINATION", "Interdisciplinary thinking · Innovation"],
        ].map(([label, skills]) => (
          <div
            key={label}
            className="border border-white/10 bg-[#101F35] p-5"
          >
            <p className="font-mono text-xs tracking-widest text-yellow-300">
              {label}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-400">{skills}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

      {/* CLOSING */}
      <section className="relative border-t border-orange-300/20">
        <div className="absolute inset-0 bg-orange-400/[0.02]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            OPPORTUNITY ENGINE / YOUR NEXT MOVE
          </p>
          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            POTENTIAL IS
            <span className="text-orange-300"> NOT THE FINISH LINE.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-400">
            Take what you discover. Put it into practice. Make something worth
            showing. Your next chapter starts with what you build today.
          </p>
          <a
            href="#stations"
            className="mt-9 inline-block border border-orange-400 px-7 py-4 text-xs font-bold tracking-widest text-orange-300 transition-colors hover:bg-orange-400 hover:text-[#101F35]"
          >
            BACK TO THE WORKSHOP ↑
          </a>
        </div>
      </section>
    </main>
  );
}