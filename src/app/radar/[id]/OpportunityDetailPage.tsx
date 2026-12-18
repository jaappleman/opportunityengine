
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useOpportunities } from "@/components/OpportunityProvider";

export default function OpportunityDetailPage() {
  const params = useParams<{ id: string }>();
  const { opportunities, isLoaded } = useOpportunities();

  const opportunityId = Number(params.id);

  // Only verified opportunities may be displayed publicly.
  const opportunity = opportunities.find(
    (item) =>
      item.id === opportunityId &&
      item.verificationStatus === "Verified"
  );

    function getOpportunityTiming() {
      if (!opportunity || !opportunity.eventStartDate) {
        return "Dates not yet confirmed";
      }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startDate = new Date(
      `${opportunity.eventStartDate}T12:00:00`
    );

    const endDate = opportunity.eventEndDate
      ? new Date(`${opportunity.eventEndDate}T12:00:00`)
      : startDate;

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      return "Dates not yet confirmed";
    }

    if (endDate < startDate) {
      return "Dates not yet confirmed";
    }

    if (today < startDate) {
      return "Upcoming";
    }

    if (today > endDate) {
      return "Completed";
    }

    return "In Progress";
  }

    function getDaysUntilEvent() {
      if (!opportunity || !opportunity.eventStartDate) {
        return "Countdown unavailable";
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const startDate = new Date(
        `${opportunity.eventStartDate}T12:00:00`
      );

      if (Number.isNaN(startDate.getTime())) {
        return "Countdown unavailable";
      }

      startDate.setHours(0, 0, 0, 0);

      const difference = startDate.getTime() - today.getTime();
      const days = Math.round(difference / (1000 * 60 * 60 * 24));

      if (days < 0) {
        return "Event has started";
      }

      if (days === 0) {
        return "Starts today";
      }

      return `${days} days until event`;
    }

  function getRegistrationStatus() {
    if (!opportunity || !opportunity.registrationDeadline) {
      return "Registration Not Confirmed";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(
      `${opportunity.registrationDeadline}T12:00:00`
    );

    if (Number.isNaN(deadline.getTime())) {
      return "Registration Not Confirmed";
    }

    deadline.setHours(0, 0, 0, 0);

    if (deadline < today) {
      return "Registration Closed";
    }

    if (deadline.getTime() === today.getTime()) {
      return "Deadline Today";
    }

    return "Registration Open";
  }

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#101F35] p-10 text-[#F4F0E5]">
        Loading opportunity details...
      </main>
    );
  }

  if (!opportunity) {
    return (
      <main className="min-h-screen bg-[#101F35] px-6 py-20 text-[#F4F0E5]">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-xs tracking-widest text-orange-400">
            OPPORTUNITY ENGINE / RADAR
          </p>

          <h1 className="mt-6 text-4xl font-bold">
            Opportunity not found.
          </h1>

          <p className="mt-4 text-slate-400">
            This opportunity may no longer be available or may not have
            been verified.
          </p>

          <Link
            href="/radar"
            className="mt-8 inline-block font-bold text-orange-400 hover:text-orange-300"
          >
            ← RETURN TO RADAR
          </Link>
        </div>
      </main>
    );
  }

  function displayDate(date: string | null) {
    if (!date) return "Date not yet confirmed";

    const parsedDate = new Date(
  date.includes("T") ? date : `${date}T12:00:00`
);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date information unavailable";
    }

    return parsedDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }
  
  function displayValue(value: string | null | undefined) {
    if (!value || value.trim() === "") {
      return "Information not yet available";
    }

    if (value === "Unknown") {
      return "Not yet verified";
    }

    return value;
  }

  
  const hasValidEventStartDate =
    Boolean(opportunity.eventStartDate) &&
    !Number.isNaN(
      new Date(`${opportunity.eventStartDate}T12:00:00`).getTime()
    );

  const hasValidRegistrationDeadline =
    Boolean(opportunity.registrationDeadline) &&
    !Number.isNaN(
      new Date(`${opportunity.registrationDeadline}T12:00:00`).getTime()
    );

  const readinessChecks = [
    hasValidEventStartDate,
    hasValidRegistrationDeadline,
    Boolean(opportunity.informationUrl),
    Boolean(opportunity.registrationUrl),
  ];


  const readinessItemsNeedingReview = readinessChecks.filter(
    (isReady) => !isReady
  ).length;

  const readinessItemsComplete = readinessChecks.length - readinessItemsNeedingReview;

  const readinessPercentage =
    readinessChecks.length === 0
      ? 0
      : Math.round(
          (readinessItemsComplete / readinessChecks.length) * 100
        );

    const readinessStatus =
      readinessItemsNeedingReview === 0
        ? "Ready to Explore"
        : "Needs Review";

  
return (
    <main className="relative min-h-screen overflow-hidden bg-[#101F35] px-6 py-16 text-[#F4F0E5]">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(140,185,232,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(140,185,232,0.045) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/radar"
            className="font-mono text-xs tracking-widest text-orange-400 transition-colors hover:text-orange-300"
          >
            ← BACK TO OPPORTUNITY RADAR
          </Link>

          <p className="font-mono text-xs tracking-widest text-slate-500">
            OPPORTUNITY ENGINE / INTELLIGENCE BRIEF
          </p>
        </div>

        <section className="relative overflow-hidden border border-blue-300/30 bg-[#142640] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:p-10">

          <div className="absolute right-0 top-0 h-40 w-40 border-b border-l border-blue-300/10" />
          <div className="absolute right-8 top-8 h-24 w-24 border border-blue-300/10" />

          <div className="relative">

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-blue-300">
                {opportunity.category.toUpperCase()}
              </span>

              <span
                className={`border px-3 py-1 font-mono text-xs ${
                  opportunity.verificationStatus === "Verified"
                    ? "border-emerald-400/30 text-emerald-300"
                    : opportunity.verificationStatus === "Under Review"
                    ? "border-yellow-400/30 text-yellow-300"
                    : "border-orange-400/30 text-orange-300"
                }`}
              >
                {opportunity.verificationStatus.toUpperCase()}
              </span>

              {opportunity.featured && (
                <span className="border border-yellow-400/30 px-3 py-1 font-mono text-xs text-yellow-300">
                  FEATURED
                </span>
              )}

              <span
                className={`border px-3 py-1 font-mono text-xs ${
                  getOpportunityTiming() === "Upcoming"
                    ? "border-blue-400/30 text-blue-300"
                    : getOpportunityTiming() === "In Progress"
                    ? "border-emerald-400/30 text-emerald-300"
                    : getOpportunityTiming() === "Completed"
                    ? "border-white/20 text-slate-400"
                    : "border-orange-400/30 text-orange-300"
                }`}
              >
                {getOpportunityTiming().toUpperCase()}
              </span>

              <span
                className={`border px-3 py-1 font-mono text-xs ${
                  getRegistrationStatus() === "Registration Open"
                    ? "border-emerald-400/30 text-emerald-300"
                    : getRegistrationStatus() === "Deadline Today"
                    ? "border-yellow-400/30 text-yellow-300"
                    : getRegistrationStatus() === "Registration Closed"
                    ? "border-white/20 text-slate-400"
                    : "border-orange-400/30 text-orange-300"
                }`}
              >
                {getRegistrationStatus().toUpperCase()}
              </span>
            </div>

            <p className="mt-10 font-mono text-xs tracking-[0.3em] text-orange-400">
              01 / OPPORTUNITY BRIEFING / RECORD {opportunity.id}
            </p>

            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
              {opportunity.name}
            </h1>

            <p className="mt-6 text-lg text-slate-300">
              Presented by {opportunity.organizer}
            </p>

            <p className="mt-6 max-w-3xl leading-8 text-slate-300">
              {opportunity.description}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              <div className="border border-blue-300/30 bg-[#101F35] p-5">
                <p className="font-mono text-xs tracking-widest text-blue-300">
                  EVENT COUNTDOWN
                </p>

                <p className="mt-3 text-2xl font-bold text-[#F4F0E5]">
                  {getDaysUntilEvent()}
                </p>
              </div>

              <div className="border border-orange-400/30 bg-[#101F35] p-5">
                <p className="font-mono text-xs tracking-widest text-orange-400">
                  OPPORTUNITY TIMELINE
                </p>

                <p className="mt-3 text-2xl font-bold text-[#F4F0E5]">
                  {getOpportunityTiming()}
                </p>
              </div>

            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="font-mono text-xs tracking-widest text-slate-500">
                INTELLIGENCE RECORD // {opportunity.id}
              </p>

              <p className="font-mono text-xs tracking-widest text-blue-300">
                TURN POTENTIAL INTO MOMENTUM
              </p>
            </div>

          </div>
        </section>


        
        {/* Opportunity Intelligence Dashboard */}
        <section className="mt-14">

          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-orange-400">
                02 / INFORMATION ANALYSIS
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Intelligence Dashboard.
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Assess the completeness of this opportunity record.
              </p>
            </div>

            <p className="font-mono text-xs tracking-widest text-slate-500">
              LIVE RECORD ASSESSMENT
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.1fr_2fr]">

            {/* Readiness Score */}
            <div className="relative overflow-hidden border border-orange-400/30 bg-[#182E4B] p-7">

              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-orange-400/10" />
              <div className="absolute -right-3 -top-3 h-28 w-28 rounded-full border border-orange-400/10" />

              <div className="relative">
                <p className="font-mono text-xs tracking-widest text-orange-400">
                  OVERALL READINESS
                </p>

                <div className="mt-8 flex items-end gap-2">
                  <span className="text-7xl font-bold tracking-tight text-[#F4F0E5]">
                    {readinessPercentage}
                  </span>

                  <span className="mb-2 text-2xl font-bold text-orange-400">
                    %
                  </span>
                </div>

                <div className="mt-5 h-2 w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-orange-400 transition-all duration-500"
                    style={{ width: `${readinessPercentage}%` }}
                  />
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <span
                    className={`inline-block border px-3 py-2 font-mono text-xs tracking-widest ${
                      readinessItemsNeedingReview === 0
                        ? "border-emerald-400/30 text-emerald-300"
                        : "border-orange-400/30 text-orange-300"
                    }`}
                  >
                    {readinessStatus.toUpperCase()}
                  </span>

                  <p className="mt-4 text-lg font-bold text-[#F4F0E5]">
                    {readinessItemsNeedingReview === 0
                      ? "All key information is available"
                      : `${readinessItemsNeedingReview} ${
                          readinessItemsNeedingReview === 1 ? "item" : "items"
                        } to review`}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {readinessItemsNeedingReview === 0
                      ? "The key event and registration details are available."
                      : "Some information is still missing. Review the intelligence checks before taking action."}
                  </p>
                </div>
              </div>
            </div>

            {/* Information Checks */}
            <div className="border border-white/10 bg-[#182E4B] p-6">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs tracking-widest text-blue-300">
                    RECORD INTEGRITY
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Information Checks
                  </h3>
                </div>

                <p className="font-mono text-xs text-slate-400">
                  {readinessItemsComplete} / {readinessChecks.length} COMPLETE
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">

                <div className="border border-white/10 bg-[#101F35] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs tracking-widest text-blue-300">
                      01 / EVENT DATES
                    </p>

                    <span className={hasValidEventStartDate ? "text-emerald-300" : "text-orange-300"}>
                      {hasValidEventStartDate ? "●" : "○"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#F4F0E5]">
                    {hasValidEventStartDate
                      ? "Date information recorded"
                      : "Awaiting date confirmation"}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Event scheduling information
                  </p>
                </div>

                <div className="border border-white/10 bg-[#101F35] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs tracking-widest text-blue-300">
                      02 / REGISTRATION
                    </p>

                    <span className={readinessChecks[1] ? "text-emerald-300" : "text-orange-300"}>
                      {readinessChecks[1] ? "●" : "○"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#F4F0E5]">
                    {getRegistrationStatus() === "Registration Not Confirmed"
                      ? "Registration details need review"
                      : getRegistrationStatus()}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Deadline and registration status
                  </p>
                </div>

                <div className="border border-white/10 bg-[#101F35] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs tracking-widest text-blue-300">
                      03 / INFORMATION LINK
                    </p>

                    <span className={opportunity.informationUrl ? "text-emerald-300" : "text-orange-300"}>
                      {opportunity.informationUrl ? "●" : "○"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#F4F0E5]">
                    {opportunity.informationUrl
                      ? "Information link available"
                      : "Awaiting official event link"}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Official opportunity information
                  </p>
                </div>

                <div className="border border-white/10 bg-[#101F35] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs tracking-widest text-blue-300">
                      04 / REGISTRATION LINK
                    </p>

                    <span className={opportunity.registrationUrl ? "text-emerald-300" : "text-orange-300"}>
                      {opportunity.registrationUrl ? "●" : "○"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#F4F0E5]">
                    {opportunity.registrationUrl
                      ? "Registration link available"
                      : "Awaiting registration link"}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Official registration destination
                  </p>
                </div>

              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#142640] px-5 py-4">
            <p className="font-mono text-xs tracking-widest text-slate-400">
              INTELLIGENCE SYSTEM / RECORD COMPLETENESS
            </p>

            <p className="font-mono text-xs tracking-widest text-blue-300">
              {readinessItemsComplete} CHECKS PASSED / {readinessItemsNeedingReview} PENDING
            </p>
          </div>

        </section>


        
        {/* Opportunity Specifications */}
        <section className="mt-16">

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-orange-400">
                03 / OPERATIONAL SPECIFICATIONS
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Opportunity Specifications.
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Essential details, access requirements, and event scheduling.
              </p>
            </div>

            <p className="font-mono text-xs tracking-widest text-slate-500">
              RECORD {opportunity.id} / DETAILS
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">

            {/* Access & Investment */}
            <div className="border border-blue-300/20 bg-[#182E4B]">

              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="font-mono text-xs tracking-widest text-blue-300">
                    MODULE 01
                  </p>

                  <h3 className="mt-1 text-lg font-bold">
                    Access & Investment
                  </h3>
                </div>

                <span className="font-mono text-xs text-slate-500">
                  ACCESS
                </span>
              </div>

              <div className="grid gap-px bg-white/10 sm:grid-cols-2">

                {[
                  {
                    label: "Attendance Format",
                    value: opportunity.format,
                  },
                  {
                    label: "Opportunity Cost",
                    value: opportunity.cost,
                  },
                  {
                    label: "Cost Details",
                    value: opportunity.costDetails || "Not specified",
                  },
                  {
                    label: "Virtual Attendance",
                    value: opportunity.virtualAttendance
                      ? "Available"
                      : "Not confirmed",
                  },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className="bg-[#142640] p-5"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-slate-500">
                      0{index + 1} / {item.label.toUpperCase()}
                    </p>

                    <p className="mt-3 text-base font-semibold text-[#F4F0E5]">
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* Schedule & Deadlines */}
            <div className="border border-orange-400/20 bg-[#182E4B]">

              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="font-mono text-xs tracking-widest text-orange-400">
                    MODULE 02
                  </p>

                  <h3 className="mt-1 text-lg font-bold">
                    Schedule & Deadlines
                  </h3>
                </div>

                <span className="font-mono text-xs text-slate-500">
                  TIMELINE
                </span>
              </div>

              <div className="space-y-0 divide-y divide-white/10">

                {[
                  {
                    label: "Event Start",
                    value: displayDate(opportunity.eventStartDate),
                  },
                  {
                    label: "Event End",
                    value: displayDate(opportunity.eventEndDate),
                  },
                  {
                    label: "Registration Deadline",
                    value: displayDate(opportunity.registrationDeadline),
                  },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-center justify-between gap-3 bg-[#142640] px-5 py-5"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-widest text-slate-500">
                        0{index + 1} / SCHEDULE
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#F4F0E5]">
                        {item.label}
                      </p>
                    </div>

                    <p className="text-sm text-blue-300">
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* Membership & Organization */}
            <div className="border border-white/10 bg-[#182E4B]">

              <div className="border-b border-white/10 px-5 py-4">
                <p className="font-mono text-xs tracking-widest text-blue-300">
                  MODULE 03
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  Membership & Organization
                </h3>
              </div>

              <div className="grid gap-px bg-white/10 sm:grid-cols-2">

                <div className="bg-[#142640] p-5">
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    01 / NSCS RELATIONSHIP
                  </p>

                  <p className="mt-3 text-sm font-semibold text-[#F4F0E5]">
                    {displayValue(opportunity.nscsRelationship)}
                  </p>
                </div>

                <div className="bg-[#142640] p-5">
                  <p className="font-mono text-[10px] tracking-widest text-slate-500">
                    02 / MEMBERSHIP REQUIRED
                  </p>

                  <p className="mt-3 text-sm font-semibold text-[#F4F0E5]">
                    {opportunity.membershipRequired
                      ? "Yes"
                      : "No membership requirement recorded"}
                  </p>
                </div>

              </div>
            </div>

            {/* Verification Record */}
            <div className="border border-emerald-400/20 bg-[#182E4B]">

              <div className="border-b border-white/10 px-5 py-4">
                <p className="font-mono text-xs tracking-widest text-emerald-300">
                  MODULE 04
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  Verification Record
                </h3>
              </div>

              <div className="bg-[#142640] p-5">
                <p className="font-mono text-[10px] tracking-widest text-slate-500">
                  01 / LAST VERIFIED
                </p>

                <p className="mt-3 text-sm font-semibold text-[#F4F0E5]">
                  {displayDate(opportunity.lastVerifiedAt)}
                </p>

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Date of the most recent recorded verification update.
                </p>
              </div>

            </div>

          </div>

          <div className="mt-5 border border-white/10 bg-[#142640] px-5 py-4">
            <p className="font-mono text-xs tracking-widest text-slate-400">
              SPECIFICATION RECORD // OPPORTUNITY {opportunity.id}
            </p>
          </div>

        </section>


        
        {/* Eligibility & Participation */}
        <section className="mt-16">

          <div className="mb-7">
            <p className="font-mono text-xs tracking-[0.25em] text-orange-400">
              04 / ACCESS & PARTICIPATION
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Participation Profile.
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Understand the requirements before pursuing this opportunity.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">

            {/* Eligibility Requirements */}
            <div className="relative overflow-hidden border border-blue-300/25 bg-[#182E4B] p-7">

              <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-blue-300/10" />

              <div className="relative">
                <p className="font-mono text-xs tracking-widest text-blue-300">
                  PARTICIPANT REQUIREMENTS / 01
                </p>

                <h3 className="mt-5 text-xl font-bold">
                  Who Can Participate?
                </h3>

                <div className="mt-5 border-l-2 border-orange-400 bg-[#101F35] p-5">
                  <p className="leading-8 text-slate-300">
                    {opportunity.eligibility || "Eligibility information not specified."}
                  </p>
                </div>

                <p className="mt-5 font-mono text-[10px] tracking-widest text-slate-500">
                  ELIGIBILITY INFORMATION / OPPORTUNITY RECORD
                </p>
              </div>
            </div>

            {/* Membership Access */}
            <div className="border border-orange-400/25 bg-[#182E4B] p-7">

              <p className="font-mono text-xs tracking-widest text-orange-400">
                ACCESS CLASSIFICATION / 02
              </p>

              <h3 className="mt-5 text-xl font-bold">
                Membership Access
              </h3>

              <div className="mt-6 border border-white/10 bg-[#101F35] p-5">

                <p className="font-mono text-[10px] tracking-widest text-slate-500">
                  NSCS MEMBERSHIP REQUIRED
                </p>

                <p className={`mt-4 text-2xl font-bold ${
                  opportunity.membershipRequired
                    ? "text-orange-300"
                    : "text-emerald-300"
                }`}>
                  {opportunity.membershipRequired ? "Required" : "Not Recorded"}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {opportunity.membershipRequired
                    ? "This opportunity is marked as requiring NSCS membership. Review the organizer's eligibility requirements for details."
                    : "No NSCS membership requirement is currently recorded. Other eligibility restrictions may still apply."}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="font-mono text-[10px] tracking-widest text-slate-500">
                  ORGANIZATION RELATIONSHIP
                </p>

                <p className="mt-2 text-sm font-semibold text-[#F4F0E5]">
                  {displayValue(opportunity.nscsRelationship)}
                </p>
              </div>

            </div>
          </div>

          <div className="mt-5 border border-white/10 bg-[#142640] px-5 py-4">
            <p className="font-mono text-xs tracking-widest text-slate-400">
              ACCESS INTELLIGENCE // REVIEW REQUIREMENTS BEFORE APPLYING
            </p>
          </div>

        </section>


        
        {/* Skills & Industry Capability Map */}
        <section className="mt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.25em] text-blue-300">
                05 / CAPABILITY INTELLIGENCE
              </p>
              <h2 className="text-3xl font-black tracking-tight">
                Capability Map.
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Explore the skills and industries connected to this opportunity.
              </p>
            </div>

            <span className="border border-blue-300/20 px-3 py-2 font-mono text-xs tracking-widest text-blue-300">
              SKILL PROFILE // SECTORS
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Skills Module */}
            <div className="relative overflow-hidden border border-blue-300/25 bg-[#182E4B] p-6 md:p-7">
              <div className="absolute right-0 top-0 h-24 w-24 border-b border-l border-blue-300/10" />

              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs tracking-widest text-blue-300">
                    MODULE 01
                  </p>
                  <h3 className="mt-2 text-xl font-bold">
                    Skills Developed
                  </h3>
                </div>

                <span className="font-mono text-3xl font-bold text-blue-300/50">
                  {String(opportunity.skills.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mb-5 h-px bg-blue-300/20" />

              {opportunity.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {opportunity.skills.map((skill, index) => (
                    <span
                      key={skill}
                      className="border border-blue-300/30 bg-blue-300/5 px-3 py-2 text-sm text-blue-200 transition-colors hover:border-blue-300/60 hover:bg-blue-300/10"
                    >
                      <span className="mr-2 font-mono text-xs text-blue-400/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="border border-dashed border-white/10 p-5 text-sm text-slate-400">
                  No skills listed yet.
                </p>
              )}

              <p className="mt-8 font-mono text-[10px] tracking-widest text-slate-500">
                DEVELOPMENT ASSETS // SKILL INVENTORY
              </p>
            </div>

            {/* Industries Module */}
            <div className="relative overflow-hidden border border-orange-400/25 bg-[#182E4B] p-6 md:p-7">
              <div className="absolute right-0 top-0 h-24 w-24 border-b border-l border-orange-400/10" />

              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs tracking-widest text-orange-300">
                    MODULE 02
                  </p>
                  <h3 className="mt-2 text-xl font-bold">
                    Related Industries
                  </h3>
                </div>

                <span className="font-mono text-3xl font-bold text-orange-300/50">
                  {String(opportunity.industries.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mb-5 h-px bg-orange-400/20" />

              {opportunity.industries.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {opportunity.industries.map((industry, index) => (
                    <span
                      key={industry}
                      className="border border-orange-400/30 bg-orange-400/5 px-3 py-2 text-sm text-orange-200 transition-colors hover:border-orange-400/60 hover:bg-orange-400/10"
                    >
                      <span className="mr-2 font-mono text-xs text-orange-400/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {industry}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="border border-dashed border-white/10 p-5 text-sm text-slate-400">
                  No industries listed yet.
                </p>
              )}

              <p className="mt-8 font-mono text-[10px] tracking-widest text-slate-500">
                INDUSTRY CONNECTIONS // SECTOR PROFILE
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#101F35] px-5 py-4">
            <span className="font-mono text-xs tracking-widest text-slate-400">
              CAPABILITY RECORD
            </span>
            <span className="font-mono text-xs tracking-widest text-blue-300">
              {opportunity.skills.length + opportunity.industries.length} TOTAL DATA POINTS
            </span>
          </div>
        </section>


        
        {/* Opportunity Action Center */}
        <section className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.25em] text-orange-400">
                06 / NEXT STEPS
              </p>
              <h2 className="text-3xl font-black tracking-tight">
                Action Center.
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Ready to explore further? Choose your next move.
              </p>
            </div>

            <span className="border border-orange-400/20 px-3 py-2 font-mono text-xs tracking-widest text-orange-300">
              EXTERNAL ACCESS
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Information Access */}
            <div className="group border border-blue-300/25 bg-[#182E4B] p-6 transition-colors hover:border-blue-300/60 md:p-7">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-blue-300">
                  ACTION 01
                </span>
                <span className="text-2xl text-blue-300">↗</span>
              </div>

              <h3 className="text-xl font-bold">
                Explore the Details.
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                Review the official opportunity information, requirements, and additional details.
              </p>

              {opportunity.informationUrl ? (
                <a
                  href={opportunity.informationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center justify-between border border-blue-300/40 px-5 py-4 text-sm font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  <span>VIEW INFORMATION</span>
                  <span>→</span>
                </a>
              ) : (
                <div className="mt-7 border border-dashed border-white/15 px-5 py-4 font-mono text-xs tracking-wider text-slate-500">
                  INFORMATION LINK PENDING
                </div>
              )}
            </div>

            {/* Registration Access */}
            <div className="group border border-orange-400/25 bg-[#182E4B] p-6 transition-colors hover:border-orange-400/60 md:p-7">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-orange-300">
                  ACTION 02
                </span>
                <span className="text-2xl text-orange-300">↗</span>
              </div>

              <h3 className="text-xl font-bold">
                Take the Next Step.
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                Visit the organizer's registration page to review participation steps and deadlines.
              </p>

              {opportunity.registrationUrl ? (
                <a
                  href={opportunity.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center justify-between border border-orange-400/40 px-5 py-4 text-sm font-bold tracking-wider text-orange-300 transition-colors hover:bg-orange-400 hover:text-[#101F35]"
                >
                  <span>OPEN REGISTRATION</span>
                  <span>→</span>
                </a>
              ) : (
                <div className="mt-7 border border-dashed border-white/15 px-5 py-4 font-mono text-xs tracking-wider text-slate-500">
                  REGISTRATION LINK PENDING
                </div>
              )}
            </div>
          </div>

          {!opportunity.informationUrl && !opportunity.registrationUrl && (
            <div className="mt-5 border border-orange-400/20 bg-orange-400/5 p-5">
              <p className="font-mono text-xs tracking-widest text-orange-300">
                <span className="mr-2">!</span>
                ACTION LINKS UNAVAILABLE
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Official opportunity links have not yet been added. Check back when the record has been updated.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#101F35] px-5 py-4">
            <span className="font-mono text-xs tracking-widest text-slate-500">
              OPPORTUNITY ENGINE // ACTION PROTOCOL
            </span>
            <span className="font-mono text-xs tracking-widest text-blue-300">
              END OF BRIEFING
            </span>
          </div>
        </section>


        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="font-mono text-xs tracking-widest text-slate-500">
            OPPORTUNITY ENGINE // TURN POTENTIAL INTO MOMENTUM
          </p>
        </div>

      </div>
    </main>
  );
}
