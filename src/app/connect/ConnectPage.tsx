
export default function ConnectPage() {
  const stations = [
    {
      number: "01",
      name: "CREW FINDER",
      label: "FIND YOUR PEOPLE",
      description:
        "Bring different skills, ideas, and perspectives together. Your next creative collaborator could be closer than you think.",
      color: "border-blue-300/30",
      accent: "text-blue-300",
      icon: "◎",
      href: "#crew-finder",
    },
    {
      number: "02",
      name: "COLLAB BOARD",
      label: "MAKE SOMETHING TOGETHER",
      description:
        "Explore project concepts, creative partnerships, and ideas looking for collaborators to help bring them to life.",
      color: "border-orange-400/30",
      accent: "text-orange-400",
      icon: "⌘",
      href: "#collab-board",
    },
    {
      number: "03",
      name: "ENGINE ROOM",
      label: "EXCHANGE IDEAS",
      description:
        "Share what you're learning, discuss ideas, get feedback, and make progress alongside a creative community.",
      color: "border-cyan-300/30",
      accent: "text-cyan-300",
      icon: "⌁",
      href: "#engine-room",
    },
    {
      number: "04",
      name: "NETWORK MAP",
      label: "EXPAND YOUR HORIZON",
      description:
        "Explore organizations, communities, industry circles, and connections that can help you discover new paths.",
      color: "border-yellow-300/30",
      accent: "text-yellow-300",
      icon: "✳",
      href: "#network-map",
    },
  ];

  const briefs = [
    {
      id: "BR-001",
      type: "DESIGN",
      title: "Design a Better Experience",
      description:
        "Identify an everyday frustration and imagine a digital experience that makes it simpler, smarter, or more enjoyable.",
      skills: ["UX", "UI", "Research", "Prototyping"],
    },
    {
      id: "BR-002",
      type: "TECHNOLOGY",
      title: "Build Something Useful",
      description:
        "Imagine a small tool, app, or interactive concept that solves a problem for a community you care about.",
      skills: ["Development", "Problem Solving", "Product"],
    },
    {
      id: "BR-003",
      type: "MEDIA",
      title: "Tell a Story Worth Sharing",
      description:
        "Create a concept that communicates an idea, highlights a perspective, or makes an audience see something differently.",
      skills: ["Video", "Writing", "Creative Direction"],
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* Blueprint Background */}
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
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                  OPPORTUNITY ENGINE / CONNECT
                </p>
              </div>

              <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
                FIND
                <br />
                YOUR <span className="text-blue-300">CREW.</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
                Great ideas rarely run on one person&apos;s energy. Find
                collaborators, exchange ideas, build connections, and turn shared
                ambition into something real.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#stations"
                  className="inline-flex items-center gap-3 bg-orange-400 px-6 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
                >
                  EXPLORE CONNECT <span>↘</span>
                </a>
                <a
                  href="#creative-briefs"
                  className="inline-flex items-center border border-white/20 px-6 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
                >
                  CREATIVE BRIEFS
                </a>
              </div>
            </div>

            {/* NETWORK VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative aspect-square overflow-hidden border border-blue-300/20 bg-[#142944]">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(#75A9DC 1px, transparent 1px), linear-gradient(90deg, #75A9DC 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />

                <svg
                  viewBox="0 0 440 440"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="220"
                    cy="220"
                    r="155"
                    stroke="#70A8DE"
                    strokeOpacity=".12"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="220"
                    cy="220"
                    r="110"
                    stroke="#70A8DE"
                    strokeOpacity=".22"
                  />
                  <circle
                    cx="220"
                    cy="220"
                    r="60"
                    stroke="#70A8DE"
                    strokeOpacity=".4"
                    strokeDasharray="3 5"
                  />

                  <path
                    d="M220 220 L100 115 L320 100 L345 290 L120 340 L220 220"
                    stroke="#6AA6DE"
                    strokeOpacity=".6"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M220 220 L80 220 L155 65 L220 220 L290 365 L380 190 L220 220"
                    stroke="#E99439"
                    strokeOpacity=".45"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M100 115 L155 65 M320 100 L380 190 M345 290 L290 365 M120 340 L80 220"
                    stroke="#6AA6DE"
                    strokeOpacity=".3"
                    strokeDasharray="5 5"
                  />

                  <circle cx="220" cy="220" r="24" fill="#E99439" fillOpacity=".15" />
                  <circle cx="220" cy="220" r="11" fill="#E99439" />
                  <circle cx="220" cy="220" r="4" fill="#F4F0E5" />

                  <circle cx="100" cy="115" r="8" fill="#8CC5FF" />
                  <circle cx="100" cy="115" r="15" stroke="#8CC5FF" strokeOpacity=".3" />
                  <circle cx="320" cy="100" r="7" fill="#E99439" />
                  <circle cx="320" cy="100" r="14" stroke="#E99439" strokeOpacity=".3" />
                  <circle cx="345" cy="290" r="8" fill="#8CC5FF" />
                  <circle cx="345" cy="290" r="16" stroke="#8CC5FF" strokeOpacity=".3" />
                  <circle cx="120" cy="340" r="7" fill="#E99439" />
                  <circle cx="120" cy="340" r="14" stroke="#E99439" strokeOpacity=".3" />
                  <circle cx="80" cy="220" r="6" fill="#5DE0CE" />
                  <circle cx="80" cy="220" r="13" stroke="#5DE0CE" strokeOpacity=".3" />
                  <circle cx="155" cy="65" r="6" fill="#8CC5FF" />
                  <circle cx="155" cy="65" r="12" stroke="#8CC5FF" strokeOpacity=".3" />
                  <circle cx="290" cy="365" r="6" fill="#5DE0CE" />
                  <circle cx="290" cy="365" r="12" stroke="#5DE0CE" strokeOpacity=".3" />
                  <circle cx="380" cy="190" r="6" fill="#E99439" />
                  <circle cx="380" cy="190" r="12" stroke="#E99439" strokeOpacity=".3" />
                </svg>

                <div className="absolute left-5 top-5 font-mono text-[9px] tracking-widest text-blue-300/50">
                  NETWORK MAP / 001
                </div>
                <div className="absolute bottom-5 right-5 font-mono text-[9px] tracking-widest text-orange-400/70">
                  CONNECTION ACTIVE
                </div>
                <div className="absolute bottom-5 left-5 font-mono text-[9px] text-blue-300/50">
                  NODE SYSTEM / 08
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-500">
                <span>INDIVIDUAL SIGNALS</span>
                <span className="text-orange-400">→ COLLECTIVE ENERGY</span>
              </div>
            </div>
          </div>

          {/* SIGNAL STRIP */}
          <div className="mt-20 grid grid-cols-2 border border-white/10 sm:grid-cols-4">
            {[
              ["01", "MEET"],
              ["02", "COLLABORATE"],
              ["03", "EXCHANGE"],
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

      {/* CONNECT STATIONS */}
      <section id="stations" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
                CONNECT / STATIONS
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                THE NETWORK.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              Four connection points. Different ways to find your people, share
              your ideas, and open new doors.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stations.map((station) => (
              <a
                key={station.number}
                href={station.href}
                className={`group relative overflow-hidden border ${station.color} bg-[#182E4B] p-8 transition duration-300 hover:-translate-y-1 hover:bg-[#203957] md:p-10`}
              >
                <div className="flex items-start justify-between">
                  <span className={`font-mono text-xs ${station.accent}`}>
                    NODE / {station.number}
                  </span>
                  <span className={`text-4xl ${station.accent} transition group-hover:scale-110`}>
                    {station.icon}
                  </span>
                </div>
                <p className={`mt-10 font-mono text-[10px] tracking-[0.25em] ${station.accent}`}>
                  {station.label}
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-wide sm:text-3xl">
                  {station.name}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                  {station.description}
                </p>
                <div className={`mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-widest ${station.accent}`}>
                  <span>ACCESS STATION</span>
                  <span className="transition group-hover:translate-x-2">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CREW FINDER */}
      <section id="crew-finder" className="border-y border-white/10 bg-[#142640] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                MODULE / 001
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                THE RIGHT
                <br />
                PEOPLE CHANGE
                <br />
                <span className="text-orange-400">EVERYTHING.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
                Not every project needs the same person. Sometimes you need a
                designer, a developer, a storyteller, a strategist, or someone
                with a perspective you&apos;ve never considered.
              </p>
            </div>

            <div className="space-y-3">
              {[
                ["DESIGNER", "Visual thinking · UI · Creative direction", "text-blue-300"],
                ["DEVELOPER", "Code · Systems · Interactive experiences", "text-cyan-300"],
                ["STORYTELLER", "Writing · Video · Narrative", "text-orange-400"],
                ["STRATEGIST", "Research · Planning · Problem solving", "text-yellow-300"],
                ["THE WILDCARD", "Fresh ideas · Unexpected perspectives", "text-emerald-300"],
              ].map(([role, skills, color]) => (
                <div
                  key={role}
                  className="flex flex-col gap-2 border border-white/10 bg-[#101F35] p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className={`font-mono text-sm font-bold ${color}`}>
                      {role}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{skills}</p>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-slate-600">
                    CREW ROLE
                  </span>
                </div>
              ))}

              <div className="border border-dashed border-blue-300/30 p-5">
                <p className="font-mono text-xs tracking-widest text-blue-300">
                  YOUR NEXT COLLABORATOR COULD BE ANYWHERE.
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Crew matching and member profiles are part of the future
                  community experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLAB BOARD */}
      <section id="collab-board" className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-12">
            <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
              MODULE / 002
            </p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
              <h2 className="text-4xl font-black sm:text-5xl">
                COLLAB BOARD<span className="text-orange-400">.</span>
              </h2>
              <span className="border border-orange-400/30 px-3 py-2 font-mono text-[10px] tracking-widest text-orange-400">
                CONCEPT PREVIEW
              </span>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Ideas are the starting point. The board is where they find
              momentum, collaborators, and a path to becoming real projects.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                number: "01",
                color: "border-blue-300/20",
                accent: "text-blue-300",
                title: "Interactive Portfolio",
                description:
                  "Create a portfolio experience that does more than display work. Make it interactive, memorable, and distinctly yours.",
                tags: ["WEB", "DESIGN", "DEVELOPMENT"],
              },
              {
                number: "02",
                color: "border-orange-400/20",
                accent: "text-orange-400",
                title: "Short Film Collaboration",
                description:
                  "Build a short film around a shared theme. Bring together directors, editors, writers, sound designers, and cinematographers.",
                tags: ["FILM", "STORY", "PRODUCTION"],
              },
              {
                number: "03",
                color: "border-cyan-300/20",
                accent: "text-cyan-300",
                title: "Creative Tech Experiment",
                description:
                  "Combine art and technology into an experiment. Prototype a new interaction, visual system, or digital experience.",
                tags: ["EXPERIMENT", "TECH", "CREATIVE"],
              },
            ].map((project) => (
              <div
                key={project.number}
                className={`border ${project.color} bg-[#182E4B] p-7`}
              >
                <div className={`flex items-center justify-between font-mono text-[10px] ${project.accent}`}>
                  <span>OPEN CONCEPT / {project.number}</span>
                  <span>◇</span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-dashed border-white/15 p-6 text-center">
            <p className="font-mono text-xs tracking-widest text-slate-500">
              PROJECT POSTING · TEAM FORMATION · COLLABORATION REQUESTS
            </p>
            <p className="mt-3 text-sm text-slate-400">
              These sample ideas are concepts, not active projects or open team
              invitations.
            </p>
          </div>
        </div>
      </section>

      {/* ENGINE ROOM */}
      <section id="engine-room" className="border-y border-white/10 bg-[#142640] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-cyan-300">
                MODULE / 003
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                THE
                <br />
                ENGINE
                <br />
                <span className="text-cyan-300">ROOM.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
                Growth happens in the exchange. Ask questions. Share what
                you&apos;re learning. Talk about the process, not just the
                finished product.
              </p>
              <div className="mt-8 border-l-2 border-cyan-300/40 pl-5">
                <p className="font-mono text-xs tracking-widest text-cyan-300">
                  COMMUNITY PRINCIPLE
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Share knowledge. Credit others. Make room. Build each other up.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  tag: "PROCESS / NOT PERFECTION",
                  title: "What are you working on?",
                  body: "Share a work in progress, a problem you're trying to solve, or a concept that's still taking shape.",
                  icon: "↗",
                },
                {
                  tag: "KNOWLEDGE / EXCHANGE",
                  title: "What did you recently learn?",
                  body: "A useful tool, a technique, a resource, or a discovery someone else might benefit from.",
                  icon: "⌘",
                },
                {
                  tag: "QUESTIONS / OPEN FLOOR",
                  title: "What are you trying to figure out?",
                  body: "Bring a question to the room. Sometimes the right answer starts with someone else's perspective.",
                  icon: "＋",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-white/10 bg-[#101F35] p-6 transition hover:border-cyan-300/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-300">
                      {item.tag}
                    </p>
                    <span className="text-xl text-cyan-300">{item.icon}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {item.body}
                  </p>
                </div>
              ))}

              <div className="border border-dashed border-cyan-300/30 p-5">
                <p className="font-mono text-xs tracking-widest text-cyan-300">
                  COMMUNITY DISCUSSIONS
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Discussion threads, replies, and shared posts will be enabled
                  when the community features are connected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NETWORK MAP */}
      <section id="network-map" className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-mono text-xs tracking-[0.3em] text-yellow-300">
            MODULE / 004
          </p>
          <h2 className="mt-5 text-4xl font-black sm:text-5xl">
            YOUR NETWORK
            <br />
            IS YOUR <span className="text-yellow-300">HORIZON.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            The creative industry is bigger than one classroom, one platform, or
            one community. Explore different paths to people, organizations, and
            new opportunities.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "STUDENT COMMUNITIES",
                description:
                  "Connect with student organizations, campus creative groups, and peer communities.",
                number: "01",
              },
              {
                title: "PROFESSIONAL NETWORKS",
                description:
                  "Explore industry organizations, professional associations, and career communities.",
                number: "02",
              },
              {
                title: "CREATIVE COLLECTIVES",
                description:
                  "Find spaces where people collaborate across disciplines and creative interests.",
                number: "03",
              },
              {
                title: "INDUSTRY EVENTS",
                description:
                  "Discover meetups, workshops, conferences, and events where connections happen.",
                number: "04",
              },
            ].map((node) => (
              <div
                key={node.number}
                className="border border-yellow-300/15 bg-[#182E4B] p-6"
              >
                <p className="font-mono text-xs text-yellow-300">
                  {node.number} / NETWORK NODE
                </p>
                <h3 className="mt-6 text-base font-bold tracking-wide">
                  {node.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {node.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-white/10 bg-[#142640] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-widest text-yellow-300">
                  NETWORK DIRECTORY
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  A curated directory of organizations and communities is a future
                  Engine Room feature.
                </p>
              </div>
              <span className="border border-yellow-300/30 px-3 py-2 font-mono text-[10px] tracking-widest text-yellow-300">
                IN DEVELOPMENT
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE BRIEFS */}
      <section
        id="creative-briefs"
        className="border-t border-white/10 bg-[#142640] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                MODULE / 005
              </p>
              <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                CREATIVE BRIEFS.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              A starting point is all you need. Take a brief, interpret it your
              way, and create something worth sharing.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {briefs.map((brief) => (
              <div
                key={brief.id}
                className="grid gap-6 border border-white/10 bg-[#101F35] p-6 md:grid-cols-[0.3fr_1fr_0.8fr] md:p-8"
              >
                <div>
                  <p className="font-mono text-xs text-orange-400">{brief.id}</p>
                  <p className="mt-2 font-mono text-[10px] tracking-widest text-slate-500">
                    {brief.type}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{brief.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {brief.description}
                  </p>
                </div>
                <div className="flex flex-wrap content-start gap-2 md:justify-end">
                  {brief.skills.map((skill) => (
                    <span
                      key={skill}
                      className="h-fit border border-orange-400/20 bg-orange-400/5 px-3 py-2 font-mono text-[9px] tracking-wider text-orange-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border border-dashed border-orange-400/30 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-orange-400">
                YOUR IDEA. YOUR INTERPRETATION.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Brief submissions and community challenges are coming to Connect.
              </p>
            </div>
            <span className="whitespace-nowrap font-mono text-xs tracking-widest text-slate-500">
              MORE BRIEFS → SOON
            </span>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-blue-300/20 py-24">
        <div className="absolute inset-0 bg-[#182E4B]" />
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-blue-300/10" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border border-orange-400/10" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            OPPORTUNITY ENGINE / CONNECT
          </p>
          <h2 className="mt-6 max-w-4xl text-5xl font-black leading-tight sm:text-7xl">
            YOUR NEXT
            <br />
            BIG THING
            <br />
            <span className="text-blue-300">WON&apos;T BE BUILT ALONE.</span>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-8 text-slate-400">
            Keep learning. Keep creating. Keep connecting. Somewhere out there is
            a person, an idea, or a conversation that changes what comes next.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/radar"
              className="bg-orange-400 px-6 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
            >
              EXPLORE OPPORTUNITIES ↗
            </a>
            <a
              href="/build"
              className="border border-white/20 px-6 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
            >
              BUILD YOUR SKILLS ↗
            </a>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] tracking-widest text-slate-500">
            <span>CONNECT / THE ENGINE ROOM</span>
            <span>TURN POTENTIAL INTO MOMENTUM.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
