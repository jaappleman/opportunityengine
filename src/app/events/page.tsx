
"use client";

import Link from "next/link";
import { useState } from "react";
import { useOpportunities } from "@/components/OpportunityProvider";

const eventTracks = [
  {
    number: "01",
    code: "INDUSTRY / EXPOSURE",
    title: "Industry Events",
    description:
      "Explore conferences, panels, showcases, and experiences that bring creative and technology industries into focus.",
    tags: ["Conferences", "Panels", "Industry Insights"],
    color: "border-orange-400",
  },
  {
    number: "02",
    code: "SKILLS / DEVELOPMENT",
    title: "Skills Workshops",
    description:
      "Find practical learning experiences designed to strengthen your craft, expand your knowledge, and build new capabilities.",
    tags: ["Workshops", "Training", "Masterclasses"],
    color: "border-blue-300",
  },
  {
    number: "03",
    code: "PEOPLE / CONNECTION",
    title: "Networking",
    description:
      "Discover opportunities to meet professionals, exchange ideas, build relationships, and find potential collaborators.",
    tags: ["Networking", "Meetups", "Community"],
    color: "border-amber-300",
  },
];

export default function EventsPage() {
  const { opportunities, isLoaded } = useOpportunities();

  
  const verifiedEvents = opportunities.filter(
    (opportunity) => opportunity.verificationStatus === "Verified"
  );
  const [searchQuery, setSearchQuery] = useState("");
    const [calendarView, setCalendarView] = useState<"timeline" | "calendar">(
    "timeline"
  );

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedFormat, setSelectedFormat] = useState("All Formats");
  const [selectedCost, setSelectedCost] = useState("All Costs");

  const categories = [
    "All Categories",
    "Workshop",
    "Competition",
    "Networking",
    "Conference",
    "Professional Development",
    "Internship",
    "Scholarship",
    "Portfolio Review",
    "Career Development",
    "Creative Challenge",
  ];

  const formats = ["All Formats", "Virtual", "In Person", "Hybrid"];

  const costs = ["All Costs", "Free", "Paid", "Varies", "Unknown"];

  
  const virtualCount = verifiedEvents.filter(
    (event) => event.format === "Virtual" || event.format === "Hybrid"
  ).length;

  const freeCount = verifiedEvents.filter(
    (event) => event.cost === "Free"
  ).length;

  const featuredCount = verifiedEvents.filter(
    (event) => event.featured
  ).length;
    const featuredEvents = verifiedEvents.filter(
    (event) => event.featured
  );

  const calendarDays = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() + 1,
    0
  ).getDate();

  const calendarFirstDay = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth(),
    1
  ).getDay();

  const calendarCells = [
    ...Array(calendarFirstDay).fill(null),
    ...Array.from({ length: calendarDays }, (_, index) => index + 1),
  ];

  const upcomingEvents = verifiedEvents
    .filter((event) => {
      if (!event.eventStartDate) return false;

      const eventDate = new Date(
        `${event.eventStartDate}T12:00:00`
      );

      return (
        !Number.isNaN(eventDate.getTime()) &&
        eventDate >= new Date(new Date().toDateString())
      );
    })
    .sort(
      (a, b) =>
        new Date(a.eventStartDate!).getTime() -
        new Date(b.eventStartDate!).getTime()
    );

  const monthlyEvents = upcomingEvents.filter((event) => {
    if (!event.eventStartDate) return false;

    const eventDate = new Date(`${event.eventStartDate}T12:00:00`);

    return (
      eventDate.getFullYear() === calendarMonth.getFullYear() &&
      eventDate.getMonth() === calendarMonth.getMonth()
    );
  });

  const monthlyFeaturedCount = monthlyEvents.filter(
    (event) => event.featured
  ).length;

const busiestMonthCount = Math.max(
  1,
  ...Array.from({ length: 12 }, (_, monthIndex) => {
    return verifiedEvents.filter((event) => {
      if (!event.eventStartDate) return false;

      const eventDate = new Date(`${event.eventStartDate}T12:00:00`);

      return (
        eventDate.getFullYear() === calendarMonth.getFullYear() &&
        eventDate.getMonth() === monthIndex
      );
    }).length;
  })
);

const monthlyActivityPercent = Math.min(
  100,
  (monthlyEvents.length / busiestMonthCount) * 100
);

  const monthlyVirtualCount = monthlyEvents.filter(
    (event) => event.format === "Virtual" || event.format === "Hybrid"
  ).length;

  const calendarEventsForDay = (day: number) =>
    upcomingEvents.filter((event) => {
      if (!event.eventStartDate) return false;

      const eventDate = new Date(
        `${event.eventStartDate}T12:00:00`
      );

      return (
        eventDate.getFullYear() === calendarMonth.getFullYear() &&
        eventDate.getMonth() === calendarMonth.getMonth() &&
        eventDate.getDate() === day
      );
    });

  const changeCalendarMonth = (direction: number) => {
    setCalendarMonth(
      (current) =>
        new Date(
          current.getFullYear(),
          current.getMonth() + direction,
          1
        )
    );
  };

const jumpToPreviousActiveMonth = () => {
  const currentMonth = calendarMonth;

  for (let offset = 1; offset <= 12; offset++) {
    const targetMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - offset,
      1
    );

    const hasEvents = verifiedEvents.some((event) => {
      if (!event.eventStartDate) return false;

      const eventDate = new Date(`${event.eventStartDate}T12:00:00`);

      return (
        eventDate.getFullYear() === targetMonth.getFullYear() &&
        eventDate.getMonth() === targetMonth.getMonth()
      );
    });

    if (hasEvents) {
      setCalendarMonth(targetMonth);
      return;
    }
  }
};

const jumpToNextActiveMonth = () => {
  const today = new Date();

  for (let offset = 1; offset <= 12; offset++) {
    const targetMonth = new Date(
      today.getFullYear(),
      today.getMonth() + offset,
      1
    );

    const hasEvents = verifiedEvents.some((event) => {
      if (!event.eventStartDate) return false;

      const eventDate = new Date(`${event.eventStartDate}T12:00:00`);

      return (
        eventDate.getFullYear() === targetMonth.getFullYear() &&
        eventDate.getMonth() === targetMonth.getMonth() &&
        eventDate >= new Date(today.toDateString())
      );
    });

    if (hasEvents) {
      setCalendarMonth(targetMonth);
      return;
    }
  }
};

  const filteredEvents = verifiedEvents.filter((event) => {
    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      !query ||
      event.name.toLowerCase().includes(query) ||
      event.organizer.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query) ||
      event.skills.some((skill) => skill.toLowerCase().includes(query)) ||
      event.industries.some((industry) =>
        industry.toLowerCase().includes(query)
      );

    const matchesCategory =
      selectedCategory === "All Categories" ||
      event.category === selectedCategory;

    const matchesFormat =
      selectedFormat === "All Formats" ||
      event.format === selectedFormat;

    const matchesCost =
      selectedCost === "All Costs" ||
      event.cost === selectedCost;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFormat &&
      matchesCost
    );
  });



  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101F35] text-[#F4F0E5]">
      {/* Blueprint Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(140,185,232,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(140,185,232,0.09) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20">

        {/* Hero */}
        <section className="relative overflow-hidden border border-white/10 bg-[#142640] p-8 md:p-14">
          <div className="absolute right-0 top-0 h-48 w-48 border-b border-l border-orange-400/20" />
          <div className="absolute right-8 top-8 h-32 w-32 border border-blue-300/20" />

          <div className="relative z-10 max-w-3xl">
            <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
              OPPORTUNITY ENGINE / EVENT CIRCUIT
            </p>

            <p className="mt-12 font-mono text-xs tracking-[0.3em] text-blue-300">
              01 / DISCOVER WHAT'S NEXT
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-[1.05] md:text-8xl">
              THE EVENT
              <span className="block text-blue-300">CIRCUIT.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              Find the rooms, experiences, and conversations that move
              your ambitions forward. Discover opportunities to learn,
              connect, create, and grow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/radar"
                className="bg-orange-400 px-7 py-4 text-sm font-bold tracking-wider text-[#101F35] transition-colors hover:bg-orange-300"
              >
                EXPLORE THE RADAR →
              </Link>

              <Link
                href="/about"
                className="border border-white/20 px-7 py-4 text-sm font-bold tracking-wider transition-colors hover:border-blue-300 hover:text-blue-300"
              >
                OUR MISSION
              </Link>
            </div>
          </div>

          <div className="relative mt-16 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 md:max-w-2xl">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-slate-500">
                DISCOVER
              </p>
              <p className="mt-2 text-sm font-bold">Experiences</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-widest text-slate-500">
                DEVELOP
              </p>
              <p className="mt-2 text-sm font-bold">Capabilities</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-widest text-slate-500">
                CONNECT
              </p>
              <p className="mt-2 text-sm font-bold">People</p>
            </div>
          </div>
        </section>

        {/* Event Tracks */}
        <section className="mt-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
                02 / EXPLORE THE CIRCUIT
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                Find Your Next Move.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Different experiences. Different pathways. One place to
              discover what comes next.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {eventTracks.map((track) => (
              <article
                key={track.number}
                className={`group border border-white/10 border-t-2 ${track.color} bg-[#182E4B] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#203958]`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-slate-500">
                    TRACK / {track.number}
                  </span>
                  <span className="text-xl text-blue-300 transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <p className="mt-10 font-mono text-[10px] tracking-widest text-orange-400">
                  {track.code}
                </p>

                <h3 className="mt-4 text-2xl font-bold">
                  {track.title}
                </h3>

                <p className="mt-5 min-h-28 text-sm leading-7 text-slate-300">
                  {track.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 px-3 py-2 font-mono text-[9px] tracking-wider text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        

{/* Event Intelligence Panel */}
<section className="mb-10">
  <div className="mb-5 flex items-center justify-between gap-4">
    <div>
      <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
        EVENT CIRCUIT / LIVE INTELLIGENCE
      </p>
      <h2 className="mt-2 text-2xl font-bold">
        Circuit Overview.
      </h2>
    </div>

    <span className="border border-emerald-400/30 px-3 py-2 font-mono text-[9px] tracking-widest text-emerald-300">
      VERIFIED DATA
    </span>
  </div>

  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
    {[
      {
        label: "VERIFIED OPPORTUNITIES",
        value: verifiedEvents.length,
        description: "Approved listings",
        color: "text-orange-400",
      },
      {
        label: "VIRTUAL ACCESS",
        value: virtualCount,
        description: "Virtual or hybrid",
        color: "text-blue-300",
      },
      {
        label: "FREE OPPORTUNITIES",
        value: freeCount,
        description: "No listed participation cost",
        color: "text-emerald-300",
      },
      {
        label: "FEATURED",
        value: featuredCount,
        description: "Spotlight selections",
        color: "text-amber-300",
      },
    ].map((metric, index) => (
      <article
        key={metric.label}
        className="border border-white/10 bg-[#182E4B] p-5"
      >
        <p className="font-mono text-[9px] tracking-widest text-slate-500">
          0{index + 1} / {metric.label}
        </p>

        <p className={`mt-5 text-4xl font-bold ${metric.color}`}>
          {metric.value}
        </p>

        <p className="mt-2 text-xs text-slate-400">
          {metric.description}
        </p>
      </article>
    ))}
  </div>
</section>

{/* Featured Opportunity Spotlight */}
{featuredEvents.length > 0 && (
  <section className="mb-20">
    <div className="mb-7">
      <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
        SPOTLIGHT / EDITORIAL PRIORITY
      </p>
      <h2 className="mt-3 text-3xl font-bold md:text-4xl">
        Featured Opportunities.
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
        Selected opportunities highlighted by the Opportunity Engine.
      </p>
    </div>

    <div className="grid gap-5 lg:grid-cols-2">
      {featuredEvents.map((event) => (
        <article
          key={event.id}
          className="relative overflow-hidden border border-orange-400/30 bg-[#182E4B] p-7 md:p-9"
        >
          <div className="absolute right-0 top-0 h-32 w-32 border-b border-l border-orange-400/20" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="bg-orange-400 px-3 py-2 font-mono text-[9px] font-bold tracking-widest text-[#101F35]">
                ★ ENGINE SPOTLIGHT
              </span>

              <span className="font-mono text-[10px] tracking-widest text-emerald-300">
                VERIFIED
              </span>
            </div>

            <p className="mt-9 font-mono text-xs tracking-widest text-blue-300">
              {event.category.toUpperCase()}
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              {event.name}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Presented by {event.organizer}
            </p>

            <p className="mt-6 leading-7 text-slate-300">
              {event.description}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-[9px] tracking-widest text-slate-500">
                  FORMAT
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {event.format}
                </p>
              </div>

              <div>
                <p className="font-mono text-[9px] tracking-widest text-slate-500">
                  COST
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {event.cost}
                </p>
              </div>
            </div>

            <Link
              href={`/radar/${event.id}`}
              className="mt-8 inline-block border border-orange-400/40 px-6 py-4 font-mono text-xs font-bold tracking-widest text-orange-400 transition-colors hover:bg-orange-400 hover:text-[#101F35]"
            >
              EXPLORE FEATURED OPPORTUNITY →
            </Link>
          </div>
        </article>
      ))}
    </div>
  </section>
)}

{/* Verified Opportunity Feed */}

<div className="mb-8 border border-blue-300/20 bg-[#142640] p-6 md:p-8">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
        DISCOVERY CONTROLS / 01
      </p>
      <h3 className="mt-2 text-xl font-bold">Refine Your Search.</h3>
    </div>

    <button
      type="button"
      onClick={() => {
        setSelectedCategory("All Categories");
        setSelectedFormat("All Formats");
        setSelectedCost("All Costs");
      }}
      className="font-mono text-xs tracking-widest text-orange-400 transition-colors hover:text-orange-300"
    >
      RESET FILTERS ↺
    </button>
  </div>

<div className="mb-6">
  <label
    htmlFor="event-search"
    className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400"
  >
    SEARCH THE OPPORTUNITY CIRCUIT
  </label>

  <div className="flex items-center border border-white/10 bg-[#101F35] transition-colors focus-within:border-blue-300">
    <span className="px-4 font-mono text-lg text-orange-400">
      ⌕
    </span>

    <input
      id="event-search"
      type="search"
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
      placeholder="Search names, organizers, skills, industries..."
      className="w-full bg-transparent py-4 pr-4 text-sm text-[#F4F0E5] outline-none placeholder:text-slate-500"
    />
  </div>
</div>

  <div className="grid gap-5 md:grid-cols-3">
    <div>
      <label htmlFor="event-category" className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400">
        OPPORTUNITY CATEGORY
      </label>
      <select
        id="event-category"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
        className="w-full border border-white/10 bg-[#101F35] px-4 py-4 text-sm text-[#F4F0E5] outline-none focus:border-blue-300"
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label htmlFor="event-format" className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400">
        ATTENDANCE FORMAT
      </label>
      <select
        id="event-format"
        value={selectedFormat}
        onChange={(event) => setSelectedFormat(event.target.value)}
        className="w-full border border-white/10 bg-[#101F35] px-4 py-4 text-sm text-[#F4F0E5] outline-none focus:border-blue-300"
      >
        {formats.map((format) => (
          <option key={format} value={format}>
            {format}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label htmlFor="event-cost" className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400">
        COST RANGE
      </label>
      <select
        id="event-cost"
        value={selectedCost}
        onChange={(event) => setSelectedCost(event.target.value)}
        className="w-full border border-white/10 bg-[#101F35] px-4 py-4 text-sm text-[#F4F0E5] outline-none focus:border-blue-300"
      >
        {costs.map((cost) => (
          <option key={cost} value={cost}>
            {cost}
          </option>
        ))}
      </select>
    </div>
  </div>

  <div className="mt-6 border-t border-white/10 pt-5">
    <p className="font-mono text-xs tracking-widest text-slate-400">
      MATCHING OPPORTUNITIES: <span className="text-orange-400">{filteredEvents.length}</span>
    </p>
  </div>
</div>

<section className="mt-24">
  <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
    <div>
      <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
        03 / LIVE OPPORTUNITY FEED
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        Opportunities in Motion.
      </h2>
    </div>

    <Link
      href="/radar"
      className="font-mono text-xs tracking-widest text-blue-300 transition-colors hover:text-orange-400"
    >
      VIEW ALL RADAR LISTINGS →
    </Link>
  </div>

  {!isLoaded ? (
    <div className="border border-white/10 bg-[#182E4B] p-10 text-center">
      <p className="font-mono text-xs tracking-widest text-blue-300">
        INITIALIZING OPPORTUNITY FEED...
      </p>
    </div>
  ) : verifiedEvents.length === 0 ? (
    <div className="border border-dashed border-blue-300/30 bg-[#142640] px-8 py-16 text-center">
      <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
        SIGNAL STATUS / AWAITING VERIFIED LISTINGS
      </p>

      <h3 className="mt-5 text-2xl font-bold">
        The Circuit Is Warming Up.
      </h3>

      <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
        Verified opportunities will appear here as they are added
        to the Opportunity Engine.
      </p>

      <Link
        href="/radar"
        className="mt-8 inline-block border border-blue-300/40 px-6 py-3 font-mono text-xs tracking-widest text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
      >
        EXPLORE THE RADAR →
      </Link>
    </div>
  ) : (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {filteredEvents.map((event) => (
        <article
          key={event.id}
          className="flex flex-col border border-white/10 bg-[#182E4B] p-7 transition-colors hover:border-blue-300/40"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] tracking-widest text-blue-300">
              {event.category.toUpperCase()}
            </span>

            <span className="border border-emerald-400/30 px-2 py-1 font-mono text-[9px] tracking-wider text-emerald-300">
              VERIFIED
            </span>
          </div>

          <h3 className="mt-7 text-2xl font-bold">
            {event.name}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Presented by {event.organizer}
          </p>

          <p className="mt-5 flex-1 text-sm leading-7 text-slate-300">
            {event.description}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-[9px] tracking-widest text-slate-500">
                FORMAT
              </p>
              <p className="mt-2 text-sm font-semibold">
                {event.format}
              </p>
            </div>

            <div>
              <p className="font-mono text-[9px] tracking-widest text-slate-500">
                COST
              </p>
              <p className="mt-2 text-sm font-semibold">
                {event.cost}
              </p>
            </div>
          </div>

          <Link
            href={`/radar/${event.id}`}
            className="mt-7 border border-orange-400/40 px-5 py-4 text-center font-mono text-xs font-bold tracking-widest text-orange-400 transition-colors hover:bg-orange-400 hover:text-[#101F35]"
          >
            VIEW OPPORTUNITY BRIEF →
          </Link>
        </article>
      ))}
    </div>
  )}
</section>

{/* Upcoming Event Timeline */}
<section className="mt-24">
  <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
    <div>
      <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
        04 / EVENT TIMELINE
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        What's Coming Up.
      </h2>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCalendarView("timeline")}
          className={`px-5 py-3 font-mono text-[10px] tracking-widest transition-colors ${
            calendarView === "timeline"
              ? "bg-orange-400 text-[#101F35]"
              : "border border-white/15 text-slate-400 hover:border-orange-400"
          }`}
        >
          TIMELINE VIEW
        </button>

        <button
          type="button"
          onClick={() => setCalendarView("calendar")}
          className={`px-5 py-3 font-mono text-[10px] tracking-widest transition-colors ${
            calendarView === "calendar"
              ? "bg-orange-400 text-[#101F35]"
              : "border border-white/15 text-slate-400 hover:border-orange-400"
          }`}
        >
          CALENDAR VIEW
        </button>
      </div>

      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
        A chronological view of verified opportunities with confirmed
        upcoming dates.
      </p>
    </div>

    <span className="border border-blue-300/20 px-4 py-3 font-mono text-xs tracking-widest text-blue-300">
      {upcomingEvents.length} UPCOMING
    </span>
  </div>

<div className="mb-8 grid grid-cols-1 border border-orange-400/20 bg-[#142640] sm:grid-cols-3">
  <div className="border-b border-white/10 p-5 sm:border-b-0 sm:border-r">
    <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
      EVENT CIRCUIT / PERIOD
    </p>
    <p className="mt-2 text-lg font-bold text-orange-400">
      {calendarMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }).toUpperCase()}
    </p>
  </div>

  <div className="border-b border-white/10 p-5 sm:border-b-0 sm:border-r">
    <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
      UPCOMING OPPORTUNITIES
    </p>
    <p className="mt-2 text-lg font-bold text-[#F4F0E5]">
      {upcomingEvents.length.toString().padStart(2, "0")}{" "}
      <span className="text-xs font-normal text-blue-300">TRACKED</span>
    </p>
  </div>

  <div className="p-5">
    <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
      FEATURED SIGNALS
    </p>
    <p className="mt-2 text-lg font-bold text-amber-300">
      {featuredEvents.length.toString().padStart(2, "0")}{" "}
      <span className="text-xs font-normal text-blue-300">SPOTLIGHTED</span>
    </p>
  </div>
</div>


  
{upcomingEvents.length === 0 ? (
  <div className="border border-dashed border-blue-300/30 bg-[#142640] p-12 text-center">
    <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
      TIMELINE / NO CONFIRMED DATES
    </p>
    <h3 className="mt-5 text-2xl font-bold">
      The Next Chapter Is Taking Shape.
    </h3>
    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-400">
      Upcoming opportunities will appear here once their dates
      have been confirmed and verified.
    </p>
  </div>
) : calendarView === "timeline" ? (
  <div className="border-l border-blue-300/30">
    {upcomingEvents.map((event, index) => (
      <article
        key={event.id}
        className="relative pb-10 pl-8 last:pb-0 md:pl-12"
      >
        <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 bg-orange-400" />

        <div className="flex flex-col gap-5 border border-white/10 bg-[#182E4B] p-6 transition-colors hover:border-blue-300/40 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] tracking-widest text-blue-300">
                TIMELINE ENTRY / {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] tracking-widest text-emerald-300">
                VERIFIED
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold md:text-2xl">
              {event.name}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              {event.organizer}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <span className="border border-white/10 px-3 py-2 font-mono text-[9px] tracking-wider text-slate-400">
                {event.category}
              </span>
              <span className="border border-white/10 px-3 py-2 font-mono text-[9px] tracking-wider text-slate-400">
                {event.format}
              </span>
              <span className="border border-white/10 px-3 py-2 font-mono text-[9px] tracking-wider text-slate-400">
                {event.cost}
              </span>
            </div>
          </div>

          <div className="shrink-0 md:text-right">
            <p className="font-mono text-[9px] tracking-widest text-slate-500">
              EVENT START
            </p>

            <p className="mt-2 text-lg font-bold text-orange-400">
              {new Date(
                `${event.eventStartDate}T12:00:00`
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            <Link
              href={`/radar/${event.id}`}
              className="mt-4 inline-block font-mono text-[10px] tracking-widest text-blue-300 hover:text-orange-400"
            >
              VIEW BRIEF →
            </Link>
          </div>
        </div>
      </article>
    ))}
  </div>
) : (
  <>
<div className="mb-6 grid gap-4 sm:grid-cols-3">
  
<div className="border border-orange-400/20 bg-[#142640] p-5">
  <p className="font-mono text-[9px] tracking-widest text-slate-400">
    MONTHLY OPPORTUNITIES
  </p>

  <p className="mt-3 text-3xl font-bold text-orange-400">
    {monthlyEvents.length}
  </p>

  <div className="mt-4 h-1.5 overflow-hidden bg-white/5">
    <div
      className="h-full bg-orange-400 transition-all duration-500"
      style={{
        width: `${monthlyActivityPercent}%`,
      }}
    />
  </div>

  <p className="mt-2 font-mono text-[9px] text-slate-500">
    MONTH ACTIVITY
  </p>
</div>


  <div className="border border-amber-300/20 bg-[#142640] p-5">
    <p className="font-mono text-[9px] tracking-widest text-slate-400">
      FEATURED
    </p>
    <p className="mt-3 text-3xl font-bold text-amber-300">
      {monthlyFeaturedCount}
    </p>
  </div>

  <div className="border border-blue-300/20 bg-[#142640] p-5">
    <p className="font-mono text-[9px] tracking-widest text-slate-400">
      VIRTUAL / HYBRID
    </p>
    <p className="mt-3 text-3xl font-bold text-blue-300">
      {monthlyVirtualCount}
    </p>
  </div>
</div>

  <div className="border border-white/10 bg-[#142640] p-6 md:p-8">
    

<div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
  <div className="flex flex-wrap items-center gap-2 sm:justify-start">
    <button
      type="button"
      onClick={() => changeCalendarMonth(-1)}
      className="border border-white/15 px-4 py-3 font-mono text-xs text-blue-300 transition-colors hover:border-orange-400 hover:text-orange-400"
    >
      ← PREVIOUS
    </button>

    <button
      type="button"
      onClick={jumpToPreviousActiveMonth}
      className="border border-blue-300/30 px-3 py-3 font-mono text-[10px] tracking-widest text-blue-300 transition-colors hover:border-orange-400 hover:text-orange-400"
    >
      ← PREVIOUS ACTIVE
    </button>
  </div>

  <div className="flex flex-wrap items-center justify-center gap-3 text-center">
    <h3 className="text-xl font-bold md:text-2xl">
      {calendarMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })}
    </h3>

    <button
      type="button"
      onClick={() => {
        const today = new Date();
        setCalendarMonth(
          new Date(today.getFullYear(), today.getMonth(), 1)
        );
      }}
      className="border border-orange-400/40 px-3 py-2 font-mono text-[10px] tracking-widest text-orange-400 transition-colors hover:bg-orange-400/10"
    >
      TODAY
    </button>
  </div>

  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
    <button
      type="button"
      onClick={jumpToNextActiveMonth}
      className="border border-blue-300/30 px-3 py-3 font-mono text-[10px] tracking-widest text-blue-300 transition-colors hover:border-orange-400 hover:text-orange-400"
    >
      NEXT ACTIVE →
    </button>

    <button
      type="button"
      onClick={() => changeCalendarMonth(1)}
      className="border border-white/15 px-4 py-3 font-mono text-xs text-blue-300 transition-colors hover:border-orange-400 hover:text-orange-400"
    >
      NEXT →
    </button>
  </div>
</div>



    <div className="grid grid-cols-7 gap-2">
      {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
        <div
          key={day}
          className="py-3 text-center font-mono text-[9px] tracking-widest text-slate-500"
        >
          {day}
        </div>
      ))}

      
{calendarCells.map((day, index) => {
  const dayEvents = day ? calendarEventsForDay(day) : [];
  const hasFeaturedEvent = dayEvents.some((event) => event.featured);

const isToday =
  day !== null &&
  day === new Date().getDate() &&
  calendarMonth.getMonth() === new Date().getMonth() &&
  calendarMonth.getFullYear() === new Date().getFullYear();

  return (
    <div
      key={`${calendarMonth.getFullYear()}-${calendarMonth.getMonth()}-${index}`}
      
className={`min-h-20 border p-2 transition-colors md:min-h-28 md:p-3 ${
  isToday
    ? "border-orange-400 bg-orange-400/10 ring-1 ring-orange-400/40"
    : hasFeaturedEvent
      ? "border-amber-400/40 bg-[#182E4B]"
      : dayEvents.length > 0
        ? "border-orange-400/30 bg-[#182E4B]"
        : "border-white/5 bg-[#101F35]"
}`}

    >
      {day && (
        <>
          <div className="flex items-center justify-between gap-1">
            <p
              className={`font-mono text-xs font-bold ${
                isToday
                  ? "text-orange-300"
                  : hasFeaturedEvent
                    ? "text-amber-300"
                    : dayEvents.length > 0
                      ? "text-orange-400"
                      : "text-slate-400"
              }`}
            >
              {String(day).padStart(2, "0")}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-1">
              {isToday && (
                <span className="font-mono text-[8px] font-bold tracking-wider text-orange-300">
                  TODAY
                </span>
              )}

              {dayEvents.length > 0 && (
                <span className="font-mono text-[9px] text-orange-300">
                  {dayEvents.length} {dayEvents.length === 1 ? "EVENT" : "EVENTS"}
                </span>
              )}
            </div>
          </div>


          {dayEvents.length > 0 && (
            <div className="mt-2 flex gap-1">
              {dayEvents.slice(0, 4).map((event) => (
                <span
                  key={event.id}
                  className={`h-1.5 w-1.5 rounded-full ${
                    event.featured ? "bg-amber-300" : "bg-orange-400"
                  }`}
                />
              ))}
            </div>
          )}

          {dayEvents.map((event) => (
            <Link
              key={event.id}
              href={`/radar/${event.id}`}
              className={`mt-2 block border-l-2 pl-2 text-[9px] leading-4 transition-colors hover:text-orange-300 md:text-xs ${
                event.featured
                  ? "border-amber-300 text-amber-200"
                  : "border-orange-400 text-blue-300"
              }`}
            >
              {event.name}
            </Link>
          ))}
        </>
      )}
    </div>
  );
})}
</div>

<div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5">
  <div className="flex items-center gap-2">
    <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
    <span className="font-mono text-[9px] tracking-widest text-slate-400">
      SCHEDULED EVENT
    </span>
  </div>

  <div className="flex items-center gap-2">
    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
    <span className="font-mono text-[9px] tracking-widest text-slate-400">
      FEATURED EVENT
    </span>
  </div>

  <div className="flex items-center gap-2">
    <span className="h-2.5 w-2.5 border border-orange-400 bg-orange-400/20" />
    <span className="font-mono text-[9px] tracking-widest text-slate-400">
      TODAY
    </span>
  </div>
</div>


    <p className="mt-6 border-t border-white/10 pt-5 font-mono text-[10px] tracking-widest text-slate-500">
      {upcomingEvents.length} VERIFIED UPCOMING OPPORTUNITIES
    </p>
  </div>
  </>
)}

</section>

        {/* Discovery Pathway */}
        <section className="mt-24 border border-blue-300/20 bg-[#142640] p-8 md:p-12">
          <p className="font-mono text-xs tracking-[0.3em] text-blue-300">
            03 / YOUR DISCOVERY PATHWAY
          </p>

          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Every Experience Starts Somewhere.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              ["01", "Discover", "Find experiences aligned with your interests."],
              ["02", "Evaluate", "Review eligibility, costs, dates, and requirements."],
              ["03", "Participate", "Take the next step and get involved."],
              ["04", "Accelerate", "Turn each experience into forward momentum."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-l border-orange-400/50 pl-5">
                <p className="font-mono text-xs text-orange-400">{number}</p>
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Radar Connection */}
        <section className="mt-24 flex flex-col justify-between gap-8 border-y border-white/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-orange-400">
              04 / READY TO EXPLORE?
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Your Next Opportunity Is Out There.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-400">
              Head to the Opportunity Radar to explore verified listings
              and review the details before taking your next step.
            </p>
          </div>

          <Link
            href="/radar"
            className="inline-flex shrink-0 items-center justify-center bg-orange-400 px-8 py-5 text-sm font-bold tracking-wider text-[#101F35] transition-colors hover:bg-orange-300"
          >
            OPEN OPPORTUNITY RADAR →
          </Link>
        </section>

        {/* Footer */}
        <footer className="mt-12 flex flex-wrap justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
            OPPORTUNITY ENGINE // EVENT CIRCUIT
          </p>
          <p className="font-mono text-[10px] tracking-widest text-slate-600">
            TURN POTENTIAL INTO MOMENTUM
          </p>
        </footer>

      </div>
    </main>
  );
}

