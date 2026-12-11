
export default function AboutPage() {
  const pillars = [
    {
      number: "01",
      name: "IGNITION",
      title: "Discover what moves you.",
      description:
        "Find events, competitions, workshops, scholarships, and professional opportunities that can turn curiosity into a starting point.",
      accent: "text-orange-400",
      border: "border-orange-400/30",
      href: "/radar",
      link: "EXPLORE RADAR",
    },
    {
      number: "02",
      name: "BUILD",
      title: "Develop your capabilities.",
      description:
        "Explore tools, learning resources, project ideas, and practical pathways that help transform potential into demonstrable skills.",
      accent: "text-blue-300",
      border: "border-blue-300/30",
      href: "/build",
      link: "ENTER BUILD",
    },
    {
      number: "03",
      name: "CONNECT",
      title: "Find your people.",
      description:
        "Discover the value of collaboration, creative communities, professional relationships, and learning from others.",
      accent: "text-cyan-300",
      border: "border-cyan-300/30",
      href: "/connect",
      link: "EXPLORE CONNECT",
    },
    {
      number: "04",
      name: "ACCELERATE",
      title: "Turn progress into momentum.",
      description:
        "Bring your experiences, skills, and connections together to move toward meaningful academic and professional goals.",
      accent: "text-yellow-300",
      border: "border-yellow-300/30",
      href: "/events",
      link: "FIND YOUR NEXT STEP",
    },
    {
      number: "05",
      name: "SHOWCASE",
      title: "Give your work a stage.",
      description:
        "Celebrate projects, communicate your creative process, and build a portfolio that tells the story behind your abilities.",
      accent: "text-emerald-300",
      border: "border-emerald-300/30",
      href: "/showcase",
      link: "VISIT SHOWCASE",
    },
  ];

  const principles = [
    {
      number: "01",
      title: "ACCESS SHOULD BE CLEAR.",
      description:
        "People should be able to understand what an opportunity offers, who can participate, what it costs, and how to take the next step.",
    },
    {
      number: "02",
      title: "PROGRESS IS PRACTICAL.",
      description:
        "Inspiration matters, but action matters too. Skills grow through exploration, experimentation, practice, and real projects.",
    },
    {
      number: "03",
      title: "COMMUNITY CREATES POSSIBILITY.",
      description:
        "New perspectives, shared knowledge, and meaningful connections can open doors that are difficult to find alone.",
    },
    {
      number: "04",
      title: "CREDIBILITY MATTERS.",
      description:
        "Opportunity information should be transparent. Verification, eligibility details, deadlines, and clear source links help people make informed decisions.",
    },
  ];

  const journey = [
    ["01", "DISCOVER", "Find a direction worth exploring."],
    ["02", "LEARN", "Develop the skills to move forward."],
    ["03", "COLLABORATE", "Exchange ideas and build together."],
    ["04", "CREATE", "Turn knowledge into meaningful work."],
    ["05", "SHARE", "Make your progress visible."],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* BLUEPRINT BACKGROUND */}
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
          <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
                <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                  OPPORTUNITY ENGINE / THE BLUEPRINT
                </p>
              </div>

              <h1 className="text-6xl font-black leading-[0.9] tracking-tight sm:text-8xl lg:text-9xl">
                BUILT
                <br />
                FOR
                <br />
                <span className="text-orange-400">WHAT&apos;S</span>
                <br />
                NEXT.
              </h1>

              <p className="mt-9 max-w-xl text-lg leading-8 text-slate-300">
                Opportunity Engine exists to help emerging talent discover
                possibilities, develop practical skills, build meaningful
                connections, and turn potential into forward motion.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#mission"
                  className="bg-orange-400 px-7 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
                >
                  DISCOVER OUR MISSION ↘
                </a>
                <a
                  href="#pillars"
                  className="border border-white/20 px-7 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
                >
                  EXPLORE THE PILLARS
                </a>
              </div>
            </div>

            {/* ENGINE BLUEPRINT */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative aspect-square overflow-hidden border border-blue-300/20 bg-[#142640]">
                <div className="absolute inset-0 opacity-30">
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(#8CB9E8 1px, transparent 1px), linear-gradient(90deg, #8CB9E8 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                </div>

                <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/20" />
                <div className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-400/30" />
                <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-blue-300/40" />

                <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-orange-400/50 bg-orange-400/10 shadow-[0_0_80px_rgba(233,148,57,0.18)]">
                  <div className="text-center">
                    <p className="font-mono text-[9px] tracking-widest text-orange-300">
                      ENGINE
                    </p>
                    <p className="mt-1 text-2xl font-black">OE</p>
                  </div>
                </div>

                <div className="absolute left-1/2 top-[10%] -translate-x-1/2 font-mono text-[10px] tracking-widest text-blue-300">
                  POTENTIAL
                </div>
                <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-orange-300">
                  MOMENTUM
                </div>
                <div className="absolute left-[7%] top-1/2 -translate-y-1/2 font-mono text-[9px] tracking-widest text-slate-500">
                  INPUT
                </div>
                <div className="absolute right-[7%] top-1/2 -translate-y-1/2 font-mono text-[9px] tracking-widest text-slate-500">
                  OUTPUT
                </div>

                <div className="absolute left-[20%] top-[24%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_15px_rgba(147,197,253,0.8)]" />
                <div className="absolute bottom-[23%] right-[20%] h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(233,148,57,0.8)]" />

                <div className="absolute bottom-5 left-5 font-mono text-[9px] tracking-widest text-slate-500">
                  SYSTEM DESIGN / 001
                </div>
                <div className="absolute right-5 top-5 font-mono text-[9px] tracking-widest text-slate-500">
                  FIG. 01
                </div>
              </div>

              <div className="mt-4 flex justify-between font-mono text-[9px] tracking-widest text-slate-500">
                <span>DESIGNED FOR POSSIBILITY</span>
                <span className="text-orange-400">EST. 001</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="relative py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
                01 / THE MISSION
              </p>
              <h2 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">
                POTENTIAL
                <br />
                NEEDS A
                <br />
                <span className="text-orange-400">DIRECTION.</span>
              </h2>
            </div>

            <div className="lg:pt-8">
              <p className="text-2xl font-bold leading-relaxed sm:text-3xl">
                Turn Potential into Momentum.
              </p>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300">
                Talent is everywhere. Access to the right information,
                experiences, resources, and relationships can be harder to
                find. Opportunity Engine brings these pieces together in one
                organized ecosystem.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
                The goal is not simply to collect opportunities. It is to help
                people understand what is available, prepare to participate,
                develop their abilities, and take meaningful next steps toward
                their futures.
              </p>
              <div className="mt-10 border-l-2 border-orange-400 pl-6">
                <p className="text-sm font-bold leading-7 text-orange-300">
                  FIND THE OPPORTUNITY. BUILD THE SKILL. MAKE THE CONNECTION.
                  CREATE THE MOMENTUM.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE GAP */}
      <section className="border-y border-white/10 bg-[#142640] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
              02 / THE OPPORTUNITY
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
              LESS SEARCHING.
              <br />
              MORE <span className="text-orange-400">DOING.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-400">
              Finding a path into a creative or professional industry can
              involve navigating scattered information, unfamiliar tools,
              unclear requirements, and disconnected communities.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "FIND THE DOOR.",
                description:
                  "Discover opportunities with clearer details about eligibility, cost, deadlines, and participation.",
                accent: "text-orange-400",
              },
              {
                number: "02",
                title: "BUILD THE SKILLS.",
                description:
                  "Explore resources and practical projects that help connect learning with real-world application.",
                accent: "text-blue-300",
              },
              {
                number: "03",
                title: "MAKE THE CONNECTION.",
                description:
                  "See the value of collaboration, professional relationships, and sharing what you create.",
                accent: "text-cyan-300",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="border border-white/10 bg-[#101F35] p-8"
              >
                <p className={`font-mono text-xs ${item.accent}`}>
                  SYSTEM / {item.number}
                </p>
                <h3 className="mt-7 text-xl font-black">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIVE PILLARS */}
      <section id="pillars" className="py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-14">
            <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
              03 / THE FRAMEWORK
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-6xl">
              FIVE PILLARS.
              <br />
              <span className="text-orange-400">ONE ENGINE.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
              Each pillar serves a different part of the journey. Together,
              they create a connected pathway from discovering possibilities
              to demonstrating what you can do.
            </p>
          </div>

          <div className="space-y-4">
            {pillars.map((pillar) => (
              <article
                key={pillar.number}
                className={`grid gap-6 border ${pillar.border} bg-[#182E4B] p-7 transition hover:bg-[#1D3859] md:grid-cols-[90px_1fr_1.4fr_auto] md:items-center md:p-9`}
              >
                <span className={`font-mono text-sm ${pillar.accent}`}>
                  {pillar.number}
                </span>

                <div>
                  <p className={`font-mono text-xs tracking-[0.25em] ${pillar.accent}`}>
                    {pillar.name}
                  </p>
                  <h3 className="mt-2 text-xl font-black">{pillar.title}</h3>
                </div>

                <p className="text-sm leading-7 text-slate-400">
                  {pillar.description}
                </p>

                {/* Enable only pillars available in the initial release. */}
                {pillar.href === "/radar" || pillar.href === "/events" ? (
                <a
                  href={pillar.href}
                  className={`whitespace-nowrap text-xs font-bold tracking-widest transition hover:underline ${pillar.accent}`}
                >
                  {pillar.link} ↗
                </a>
              ) : (
                <span className="whitespace-nowrap font-mono text-xs font-bold tracking-widest text-slate-500">
                  COMING SOON
                </span>
              )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-y border-white/10 bg-[#142640] py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                04 / THE PHILOSOPHY
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
                BUILT ON
                <br />
                <span className="text-orange-400">PURPOSE.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
                The experience matters. The information matters. And the
                people using the platform matter most.
              </p>
            </div>

            <div className="border-t border-white/10">
              {principles.map((principle) => (
                <div
                  key={principle.number}
                  className="grid gap-3 border-b border-white/10 py-7 sm:grid-cols-[60px_1fr]"
                >
                  <span className="font-mono text-xs text-orange-400">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-black tracking-widest">
                      {principle.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE JOURNEY */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-cyan-300">
              05 / THE JOURNEY
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-6xl">
              FROM CURIOSITY
              <br />
              TO <span className="text-orange-400">MOMENTUM.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400">
              Growth is not always a straight line. This framework offers a
              starting point, not a rigid set of rules.
            </p>
          </div>

          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {journey.map(([number, title, description], index) => (
              <div
                key={number}
                className="relative border border-white/10 bg-[#182E4B] p-6"
              >
                <p className="font-mono text-xs text-orange-400">{number}</p>
                <h3 className="mt-7 text-lg font-black tracking-wider">
                  {title}
                </h3>
                <p className="mt-3 text-xs leading-6 text-slate-400">
                  {description}
                </p>
                {index < journey.length - 1 && (
                  <span className="absolute -right-2 top-1/2 z-10 hidden text-orange-400 lg:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT SERVES */}
      <section className="border-y border-white/10 bg-[#142640] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
                06 / THE COMMUNITY
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                POSSIBILITY
                <br />
                HAS MANY
                <br />
                <span className="text-blue-300">STARTING POINTS.</span>
              </h2>
            </div>

            <div className="space-y-6 text-sm leading-7 text-slate-400">
              <p>
                Opportunity Engine is designed for students, emerging
                professionals, creators, and lifelong learners exploring
                creative industries and professional development.
              </p>
              <p>
                Whether someone is discovering a field, developing a new
                skill, preparing a portfolio, looking for an event, or hoping
                to meet collaborators, the platform aims to make the next step
                easier to identify.
              </p>
              <p>
                Opportunities may come from universities, professional
                organizations, industry groups, creative communities, and
                external providers. Participation requirements belong to each
                individual opportunity and should always be clearly stated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="relative overflow-hidden py-32">
        <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full border border-orange-400/10" />
        <div className="pointer-events-none absolute -right-16 top-16 h-[360px] w-[360px] rounded-full border border-blue-300/10" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            07 / THE VISION
          </p>
          <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[1.05] sm:text-7xl lg:text-8xl">
            NOT JUST A
            <br />
            PLACE TO FIND
            <br />
            <span className="text-orange-400">OPPORTUNITIES.</span>
          </h2>
          <p className="mt-9 max-w-2xl text-lg leading-8 text-slate-300">
            A connected ecosystem where discovery leads to development,
            development leads to confidence, and confidence creates new
            possibilities.
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            The vision is to keep building a platform that makes the creative
            and professional journey more visible, more connected, and more
            actionable.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-white/10 bg-[#182E4B] py-24">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
          <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
            OPPORTUNITY ENGINE / YOUR NEXT CHAPTER
          </p>
          <h2 className="mt-7 text-5xl font-black leading-tight sm:text-7xl">
            YOUR POTENTIAL.
            <br />
            <span className="text-orange-400">YOUR MOMENTUM.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-slate-400">
            Discover something worth pursuing. Build something worth sharing.
            Connect with people who help you grow.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/radar"
              className="bg-orange-400 px-7 py-4 text-sm font-bold tracking-widest text-[#101F35] transition hover:bg-orange-300"
            >
              EXPLORE OPPORTUNITIES ↗
            </a>
            <a
              href="/"
              className="border border-white/20 px-7 py-4 text-sm font-bold tracking-widest transition hover:border-blue-300 hover:text-blue-300"
            >
              BACK TO HOME
            </a>
          </div>

          <div className="mt-20 border-t border-white/10 pt-7">
            <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
              OPPORTUNITY ENGINE / TURN POTENTIAL INTO MOMENTUM.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
