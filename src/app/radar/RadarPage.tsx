
"use client";

import { useMemo, useState } from "react";
import { useOpportunities } from "@/components/OpportunityProvider";
import { OPPORTUNITY_CATEGORIES } from "@/lib/opportunities";
import Link from "next/link";

// Populate the category filter from the centralized registry.
const categories = [
  "All Categories",
  ...OPPORTUNITY_CATEGORIES,
];

const formats = ["All Formats", "Virtual", "In Person", "Hybrid"];
const costs = ["All Costs", "Free", "Paid", "Varies", "Unknown"];

function formatDate(date: string | null) {
  if (!date) return "Not yet announced";

  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return "Not yet announced";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function RadarPage() {
  const { opportunities: allOpportunities, isLoaded } = useOpportunities();

  const verifiedOpportunities = allOpportunities.filter(
    (opportunity) => opportunity.verificationStatus === "Verified"
  );

  const featuredOpportunities = verifiedOpportunities.filter(
    (opportunity) => opportunity.featured
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [format, setFormat] = useState("All Formats");
  const [cost, setCost] = useState("All Costs");

  const filteredOpportunities = useMemo(() => {
    return verifiedOpportunities.filter((opportunity) => {
      const searchMatch = `${opportunity.name} ${opportunity.description} ${opportunity.category} ${opportunity.organizer} ${opportunity.industries.join(" ")} ${opportunity.skills.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "All Categories" || opportunity.category === category;

      const formatMatch =
        format === "All Formats" || opportunity.format === format;

      const costMatch =
        cost === "All Costs" || opportunity.cost === cost;

      return searchMatch && categoryMatch && formatMatch && costMatch;
    });
  }, [verifiedOpportunities, search, category, format, cost]);

  const virtualCount = verifiedOpportunities.filter(
    (opportunity) => opportunity.virtualAttendance
  ).length;

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#101F35] px-6 py-20 text-[#F4F0E5]">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-xs tracking-[0.3em] text-orange-400">
            OPPORTUNITY ENGINE / RADAR
          </div>
          <p className="mt-8 text-2xl font-bold">Initializing Radar...</p>
          <div className="mt-6 h-1 w-48 overflow-hidden bg-white/10">
            <div className="h-full w-1/2 animate-pulse bg-orange-400" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#101F35] px-5 py-10 text-[#F4F0E5] md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* RADAR HERO */}
        <section className="relative overflow-hidden border border-blue-300/15 bg-[#142741]">
          {/* Blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(147,197,253,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.5) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative grid items-center gap-10 px-7 py-12 md:px-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                <p className="font-mono text-[10px] tracking-[0.28em] text-orange-400 sm:text-xs">
                  OPPORTUNITY ENGINE / DISCOVERY SYSTEM
                </p>
              </div>

              <h1 className="mt-8 text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
                Find your
                <span className="block text-blue-300">next move.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Your next skill, connection, challenge, or career breakthrough
                could be closer than you think. Explore opportunities.
                Find your signal.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#radar-discovery"
                  className="inline-flex items-center gap-3 bg-orange-400 px-6 py-4 text-xs font-black tracking-[0.15em] text-[#101F35] transition-all hover:bg-orange-300"
                >
                  SCAN OPPORTUNITIES
                  <span>↘</span>
                </a>

                <div className="flex items-center border border-white/15 px-5 py-4 font-mono text-xs text-slate-400">
                  <span className="mr-2 text-emerald-300">●</span>
                  VERIFIED SIGNALS ONLY
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    SYSTEM
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-300">
                    ACTIVE
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    ACCESS
                  </p>
                  <p className="mt-1 text-sm font-bold">OPEN DISCOVERY</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    MISSION
                  </p>
                  <p className="mt-1 text-sm font-bold">TURN POTENTIAL INTO MOMENTUM</p>
                </div>
              </div>
            </div>

            {/* Radar visual */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute h-[95%] w-[95%] rounded-full border border-blue-300/10" />
                <div className="absolute h-[75%] w-[75%] rounded-full border border-blue-300/15" />
                <div className="absolute h-[55%] w-[55%] rounded-full border border-blue-300/20" />
                <div className="absolute h-[35%] w-[35%] rounded-full border border-blue-300/25" />
                <div className="absolute h-px w-full bg-blue-300/15" />
                <div className="absolute h-full w-px bg-blue-300/15" />
                <div className="absolute h-[70%] w-[70%] rotate-45 border border-blue-300/10" />
                <div className="absolute h-[70%] w-[70%] -rotate-45 border border-blue-300/10" />
              </div>

              {/* Sweep sector */}
              <div className="absolute inset-[5%] overflow-hidden rounded-full">
                <div className="absolute inset-0 animate-[spin_12s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,rgba(96,165,250,0.02)_310deg,rgba(96,165,250,0.17)_360deg)]" />
              </div>

              {/* Signal points */}
              <div className="absolute left-[28%] top-[24%] h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_16px_rgba(233,148,57,0.8)]" />
              <div className="absolute right-[24%] top-[38%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_16px_rgba(147,197,253,0.8)]" />
              <div className="absolute bottom-[29%] left-[36%] h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_16px_rgba(233,148,57,0.8)]" />
              <div className="absolute bottom-[20%] right-[32%] h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.8)]" />

              {/* Center */}
              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center border border-orange-400/50 bg-[#101F35]/90 shadow-[0_0_45px_rgba(233,148,57,0.12)]">
                <span className="text-3xl font-black text-orange-400">OE</span>
                <span className="mt-1 font-mono text-[8px] tracking-[0.25em] text-slate-400">
                  RADAR CORE
                </span>
              </div>

              {/* Technical labels */}
              <span className="absolute left-2 top-1/2 font-mono text-[9px] tracking-widest text-blue-300/50">
                01 / SCAN
              </span>
              <span className="absolute right-2 top-1/2 font-mono text-[9px] tracking-widest text-blue-300/50">
                SIGNAL / 04
              </span>
              <span className="absolute left-1/2 top-2 -translate-x-1/2 font-mono text-[9px] tracking-[0.3em] text-blue-300/50">
                OPPORTUNITY GRID
              </span>
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.3em] text-blue-300/50">
                POTENTIAL DETECTED
              </span>
            </div>
          </div>

          {/* Hero footer strip */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-blue-300/15 bg-[#101F35]/70 px-7 py-4 font-mono text-[10px] tracking-widest text-slate-500 md:px-12">
            <span>OPPORTUNITY DISCOVERY NETWORK</span>
            <span className="text-blue-300/60">[ OE / 001 ]</span>
          </div>
        </section>

        {/* METRICS STRIP */}
        <section className="mt-6 grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4">
          <div className="bg-[#142741] p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-widest text-slate-500">
              VERIFIED OPPORTUNITIES
            </p>
            <p className="mt-2 text-3xl font-black text-[#F4F0E5]">
              {verifiedOpportunities.length.toString().padStart(2, "0")}
            </p>
          </div>
          <div className="bg-[#142741] p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-widest text-slate-500">
              FEATURED SIGNALS
            </p>
            <p className="mt-2 text-3xl font-black text-orange-400">
              {featuredOpportunities.length.toString().padStart(2, "0")}
            </p>
          </div>
          <div className="bg-[#142741] p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-widest text-slate-500">
              VIRTUAL ACCESS
            </p>
            <p className="mt-2 text-3xl font-black text-blue-300">
              {virtualCount.toString().padStart(2, "0")}
            </p>
          </div>
          <div className="bg-[#142741] p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-widest text-slate-500">
              DISCOVERY MODE
            </p>
            <p className="mt-2 text-3xl font-black text-emerald-300">
              OPEN
            </p>
          </div>
        </section>

        {/* FEATURED SPOTLIGHT */}
        {featuredOpportunities.length > 0 && (
          <section className="mt-16">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
                  [ PRIORITY SIGNAL ]
                </p>
                <h2 className="mt-3 text-3xl font-black md:text-4xl">
                  Spotlight<span className="text-orange-400">.</span>
                </h2>
                <p className="mt-3 text-sm text-slate-400">
                  Opportunities selected to put on your radar.
                </p>
              </div>
              <span className="border border-orange-400/25 px-4 py-2 font-mono text-xs text-orange-300">
                {featuredOpportunities.length} SELECTED
              </span>
            </div>

            {/* Primary featured card */}
            {featuredOpportunities.slice(0, 1).map((opportunity) => (
              <article
                key={opportunity.id}
                className="relative overflow-hidden border border-orange-400/25 bg-[#182E4B]"
              >
                <div className="absolute bottom-0 right-0 top-0 hidden w-1/3 bg-[linear-gradient(135deg,transparent,rgba(233,148,57,0.06))] lg:block" />
                <div className="relative grid gap-8 p-7 md:p-10 lg:grid-cols-[1fr_280px] lg:gap-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="bg-orange-400/10 px-3 py-1.5 font-mono text-[10px] tracking-widest text-orange-300">
                        ★ FEATURED OPPORTUNITY
                      </span>
                      <span className="bg-emerald-400/10 px-3 py-1.5 font-mono text-[10px] tracking-widest text-emerald-300">
                        VERIFIED
                      </span>
                    </div>

                    <h3 className="mt-6 text-3xl font-black leading-tight md:text-4xl">
                      {opportunity.name}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                      {opportunity.description}
                    </p>

                    <p className="mt-4 font-mono text-xs text-slate-500">
                      PRESENTED BY /{" "}
                      <span className="text-blue-300">
                        {opportunity.organizer}
                      </span>
                    </p>

                    <Link
                      href={`/radar/${opportunity.id}`}
                      className="mt-7 inline-flex items-center gap-4 border border-orange-400/50 px-6 py-4 font-mono text-xs font-bold tracking-widest text-orange-300 transition-all hover:bg-orange-400 hover:text-[#101F35]"
                    >
                      OPEN OPPORTUNITY FILE
                      <span>↗</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-1">
                    <div className="bg-[#101F35]/70 p-5">
                      <p className="font-mono text-[9px] tracking-widest text-slate-500">
                        CATEGORY
                      </p>
                      <p className="mt-2 text-sm font-bold text-blue-300">
                        {opportunity.category}
                      </p>
                    </div>
                    <div className="bg-[#101F35]/70 p-5">
                      <p className="font-mono text-[9px] tracking-widest text-slate-500">
                        FORMAT
                      </p>
                      <p className="mt-2 text-sm font-bold">
                        {opportunity.format}
                      </p>
                    </div>
                    <div className="bg-[#101F35]/70 p-5">
                      <p className="font-mono text-[9px] tracking-widest text-slate-500">
                        EVENT DATE
                      </p>
                      <p className="mt-2 text-sm font-bold">
                        {formatDate(opportunity.eventStartDate)}
                      </p>
                    </div>
                    <div className="bg-[#101F35]/70 p-5">
                      <p className="font-mono text-[9px] tracking-widest text-slate-500">
                        COST
                      </p>
                      <p className="mt-2 text-sm font-bold text-emerald-300">
                        {opportunity.cost}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Additional featured signals */}
            {featuredOpportunities.length > 1 && (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {featuredOpportunities.slice(1).map((opportunity) => (
                  <article
                    key={opportunity.id}
                    className="border border-white/10 bg-[#142741] p-6 transition-colors hover:border-orange-400/30"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-orange-300">
                      ★ FEATURED / {opportunity.category.toUpperCase()}
                    </p>
                    <h3 className="mt-4 text-xl font-bold">
                      {opportunity.name}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                      {opportunity.description}
                    </p>
                    <Link
                      href={`/radar/${opportunity.id}`}
                      className="mt-5 inline-block font-mono text-xs tracking-widest text-blue-300 transition-colors hover:text-orange-300"
                    >
                      VIEW SIGNAL ↗
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* DISCOVERY SEARCH */}
        <section
          id="radar-discovery"
          className="mt-16 scroll-mt-24"
        >
          <div className="mb-7">
            <p className="font-mono text-[10px] tracking-[0.3em] text-blue-300">
              [ SCAN / FILTER / DISCOVER ]
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Find your signal<span className="text-orange-400">.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Narrow the field. Follow your interests. Find the opportunities
              that move you forward.
            </p>
          </div>

          {/* Search + filters */}
          <div className="border border-blue-300/15 bg-[#142741] p-5 md:p-8">
            <label
              htmlFor="opportunity-search"
              className="font-mono text-[10px] tracking-[0.2em] text-orange-300"
            >
              SEARCH OPPORTUNITY DATABASE
            </label>

            <div className="relative mt-3">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-300">
                ⌕
              </span>
              <input
                id="opportunity-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search skills, industries, events, organizations..."
                className="w-full border border-white/10 bg-[#101F35] py-4 pl-12 pr-5 text-sm text-[#F4F0E5] outline-none transition-colors placeholder:text-slate-600 focus:border-orange-400/60"
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  id: "category-filter",
                  label: "CATEGORY",
                  value: category,
                  setter: setCategory,
                  options: categories,
                },
                {
                  id: "format-filter",
                  label: "ATTENDANCE",
                  value: format,
                  setter: setFormat,
                  options: formats,
                },
                {
                  id: "cost-filter",
                  label: "COST",
                  value: cost,
                  setter: setCost,
                  options: costs,
                },
              ].map((filter) => (
                <div key={filter.id}>
                  <label
                    htmlFor={filter.id}
                    className="mb-2 block font-mono text-[9px] tracking-[0.2em] text-slate-500"
                  >
                    {filter.label}
                  </label>
                  <select
                    id={filter.id}
                    value={filter.value}
                    onChange={(event) => filter.setter(event.target.value)}
                    className="w-full appearance-none border border-white/10 bg-[#101F35] px-4 py-3.5 text-sm text-[#F4F0E5] outline-none transition-colors focus:border-orange-400/60"
                  >
                    {filter.options.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Categories");
                  setFormat("All Formats");
                  setCost("All Costs");
                }}
                className="font-mono text-[10px] tracking-widest text-slate-400 transition-colors hover:text-orange-300"
              >
                ↺ RESET SCAN PARAMETERS
              </button>
              <span className="font-mono text-[10px] text-blue-300">
                {filteredOpportunities.length} MATCHING SIGNALS
              </span>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-blue-300">
                [ RADAR / RESULTS ]
              </p>
              <h2 className="mt-2 text-2xl font-black md:text-3xl">
                Opportunity feed
              </h2>
            </div>
            <p className="font-mono text-xs text-orange-300">
              {filteredOpportunities.length.toString().padStart(2, "0")}{" "}
              RESULTS
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredOpportunities.map((opportunity, index) => (
              <article
                key={opportunity.id}
                className="group relative flex flex-col overflow-hidden border border-white/10 bg-[#142741] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/30"
              >
                {/* Card top accent */}
                <div className="h-0.5 w-full bg-blue-300/30 transition-colors group-hover:bg-orange-400" />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-blue-300">
                      {opportunity.category.toUpperCase()}
                    </span>
                    <span
                      className={`shrink-0 px-2.5 py-1 font-mono text-[9px] tracking-widest ${
                        opportunity.cost === "Free"
                          ? "bg-emerald-400/10 text-emerald-300"
                          : "bg-orange-400/10 text-orange-300"
                      }`}
                    >
                      {opportunity.cost.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 font-mono text-[9px] tracking-widest text-slate-500">
                    <span className="text-emerald-300">●</span>
                    VERIFIED SIGNAL
                    <span className="ml-auto text-slate-600">
                      OE / {String(index + 1).padStart(3, "0")}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug transition-colors group-hover:text-blue-200">
                    {opportunity.name}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                    {opportunity.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="border border-white/10 px-2.5 py-1 text-[10px] text-slate-400">
                      {opportunity.format}
                    </span>
                    {opportunity.virtualAttendance && (
                      <span className="border border-blue-300/20 px-2.5 py-1 text-[10px] text-blue-300">
                        VIRTUAL ACCESS
                      </span>
                    )}
                  </div>

                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    <div className="flex items-start justify-between gap-4 text-xs">
                      <span className="text-slate-500">ORGANIZER</span>
                      <span className="text-right text-slate-300">
                        {opportunity.organizer}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 text-xs">
                      <span className="text-slate-500">EVENT DATE</span>
                      <span className="text-right text-slate-300">
                        {formatDate(opportunity.eventStartDate)}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 text-xs">
                      <span className="text-slate-500">DEADLINE</span>
                      <span className="text-right text-slate-300">
                        {formatDate(opportunity.registrationDeadline)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/radar/${opportunity.id}`}
                    className="mt-7 flex items-center justify-between border border-white/10 px-4 py-3.5 font-mono text-[10px] tracking-widest text-[#F4F0E5] transition-all group-hover:border-orange-400/40 group-hover:bg-orange-400/5 group-hover:text-orange-300"
                  >
                    EXPLORE OPPORTUNITY
                    <span className="transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Empty state */}
          {filteredOpportunities.length === 0 && (
            <div className="relative overflow-hidden border border-white/10 bg-[#142741] px-6 py-16 text-center md:py-24">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/5" />
              <p className="font-mono text-[10px] tracking-[0.3em] text-orange-300">
                [ NO SIGNAL DETECTED ]
              </p>
              <h3 className="relative mt-5 text-2xl font-black">
                {verifiedOpportunities.length === 0
                  ? "The Radar is warming up."
                  : "No matching signals."}
              </h3>
              <p className="relative mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
                {verifiedOpportunities.length === 0
                  ? "New opportunities will appear here once they have been reviewed and verified. The next signal is on its way."
                  : "Nothing matches your current scan parameters. Adjust your search or filters to explore a wider field."}
              </p>
              {verifiedOpportunities.length > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All Categories");
                    setFormat("All Formats");
                    setCost("All Costs");
                  }}
                  className="relative mt-6 border border-blue-300/25 px-5 py-3 font-mono text-xs tracking-widest text-blue-300 transition-colors hover:border-orange-400/50 hover:text-orange-300"
                >
                  RESET SCAN ↺
                </button>
              )}
            </div>
          )}
        </section>

        {/* SIGNAL FOOTER */}
        <footer className="mt-16 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-[10px] tracking-widest text-slate-500">
              OPPORTUNITY ENGINE / RADAR NETWORK
            </p>
            <p className="max-w-2xl text-xs leading-6 text-slate-500">
              Demonstration opportunities are sample content used to develop the
              Radar interface. They are not verified event listings or active
              registration opportunities.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
