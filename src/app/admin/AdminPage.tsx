"use client";

import { useState } from "react";

import { useOpportunities } from "@/components/OpportunityProvider";
import {
  OPPORTUNITY_CATEGORIES,
  DISCOVERY_METHODS,
  createDefaultDiscovery,
  type DiscoveryMethod,
  type Opportunity,
} from "@/lib/opportunities";

function isValidWebUrl(value: string) {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function getVerificationIssues(opportunity: Opportunity): string[] {
  const issues: string[] = [];

  if (!opportunity.name.trim()) {
    issues.push("Opportunity name is missing.");
  }

  if (!opportunity.organizer.trim()) {
    issues.push("Organizer is missing.");
  }

  if (!opportunity.description.trim()) {
    issues.push("Description is missing.");
  }

  if (!opportunity.eventStartDate) {
    issues.push("Event start date is missing.");
  }

  if (!opportunity.informationUrl.trim() ||
      !isValidWebUrl(opportunity.informationUrl)) {
    issues.push("A valid event information URL is required.");
  }

  if (
    opportunity.registrationRequirement !== "Required" &&
    opportunity.registrationRequirement !== "Not Required"
  ) {
    issues.push("Registration requirement must be confirmed.");
  }

  
  if (opportunity.registrationRequirement === "Required") {
    if (!opportunity.registrationDeadline) {
      issues.push("Registration deadline is missing.");
    } else {
      const deadline = new Date(
        `${opportunity.registrationDeadline}T12:00:00`
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (Number.isNaN(deadline.getTime())) {
        issues.push("Registration deadline is invalid.");
      } else {
        deadline.setHours(0, 0, 0, 0);

        if (deadline < today) {
          issues.push("Registration deadline has already passed.");
        }
      }
    }
    
    if (
      !opportunity.registrationUrl.trim() ||
      !isValidWebUrl(opportunity.registrationUrl)
    ) {
      issues.push("A valid registration URL is required.");
    }
  }

  return issues;
}

// Display compact discovery metadata for an opportunity.
function DiscoverySummary({
  opportunity,
}: {
  opportunity: Opportunity;
}) {
  const discovery =
    opportunity.discovery ?? createDefaultDiscovery();

  const discoveryDate = discovery.discoveredAt
    ? new Date(discovery.discoveredAt)
    : null;

  const formattedDate =
    discoveryDate &&
    !Number.isNaN(discoveryDate.getTime())
      ? discoveryDate.toLocaleString()
      : "Unknown";

  return (
    <div className="mt-3 space-y-1 border-l border-blue-300/25 pl-3">
      <p className="font-mono text-[10px] text-blue-300">
        DISCOVERY / {discovery.discoveryMethod.toUpperCase()}
      </p>

      <p className="break-words text-xs text-slate-400">
        Source: {discovery.discoverySource.trim() || "Unknown"}
      </p>

      <p className="text-xs text-slate-500">
        Discovered: {formattedDate}
      </p>
    </div>
  );
}

export default function AdminPage() {
  const [editingOpportunity, setEditingOpportunity] =
    useState<Opportunity | null>(null);
  const [isCreatingOpportunity, setIsCreatingOpportunity] =
    useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [verificationIssues, setVerificationIssues] = useState<{
    opportunityId: number;
    issues: string[];
  } | null>(null);
  const [newOpportunity, setNewOpportunity] =
    useState<Omit<Opportunity, "id">>({
      name: "",
      organizer: "",
      description: "",
      category: "Workshop",
      industries: [],
      skills: [],
      format: "Virtual",
      virtualAttendance: true,
      cost: "Unknown",
      costDetails: "",
      eligibility: "",
      membershipRequired: false,
      eventStartDate: null,
      eventEndDate: null,
      registrationDeadline: null,
      registrationRequirement: "Unconfirmed",
      informationUrl: "",
      registrationUrl: "",
      nscsRelationship: "None",
      verificationStatus: "Unverified",
      lastVerifiedAt: null,
      featured: false,
      discovery: {
        ...createDefaultDiscovery(),
        discoveryMethod: "Manual Entry",
      },
    });
  const {
    opportunities: allOpportunities,
    isLoaded,
    verificationHistory,
    updateVerificationStatus,
    toggleFeatured,
    updateOpportunity,
    addOpportunity,
  } = useOpportunities();

function handleCreateOpportunity() {
  if (
    !newOpportunity.name.trim() ||
    !newOpportunity.organizer.trim() ||
    !newOpportunity.description.trim()
  ) {
    return;
  }

  addOpportunity({
    ...newOpportunity,
    name: newOpportunity.name.trim(),
    organizer: newOpportunity.organizer.trim(),
    description: newOpportunity.description.trim(),
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
    discovery: {
      ...(newOpportunity.discovery ?? createDefaultDiscovery()),
      discoveryMethod:
        newOpportunity.discovery?.discoveryMethod ?? "Manual Entry",
    },
  });

  setNewOpportunity({
    name: "",
    organizer: "",
    description: "",
    category: "Workshop",
    industries: [],
    skills: [],
    format: "Virtual",
    virtualAttendance: true,
    cost: "Unknown",
    costDetails: "",
    eligibility: "",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    registrationRequirement: "Unconfirmed",
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "None",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
    discovery: {
      ...createDefaultDiscovery(),
      discoveryMethod: "Manual Entry",
    },
  });

  setIsCreatingOpportunity(false);
}
  const filteredOpportunities = allOpportunities.filter(
    (opportunity) => {
      const query = searchQuery.toLowerCase().trim();

      if (!query) return true;

      return (
        opportunity.name.toLowerCase().includes(query) ||
        opportunity.organizer.toLowerCase().includes(query) ||
        opportunity.category.toLowerCase().includes(query) ||
        opportunity.industries.some((industry) =>
          industry.toLowerCase().includes(query)
        ) ||
        opportunity.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        )
      );
    }
  );

  const needsReview = filteredOpportunities.filter(
    (opportunity) =>
      opportunity.verificationStatus === "Unverified" ||
      opportunity.verificationStatus === "Under Review"
  );

  const verified = filteredOpportunities.filter(
    (opportunity) =>
      opportunity.verificationStatus === "Verified"
  );

  const featured = filteredOpportunities.filter(
    (opportunity) => opportunity.featured
  );

  const inactive = filteredOpportunities.filter(
    (opportunity) =>
    opportunity.verificationStatus === "Expired" ||
    opportunity.verificationStatus === "Archived"
  );

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#101F35] p-10 text-[#F4F0E5]">
        Loading Opportunity Engine...
      </main>
    );
  }

  
  const stats = [
    {
      label: "Total Opportunities",
      value: allOpportunities.length,
      description: "Complete opportunity pipeline",
      color: "text-blue-300",
    },
    {
      label: "Verified",
      value: verified.length,
      description: "Approved opportunities",
      color: "text-emerald-400",
    },
    {
      label: "Under Review",
      value: allOpportunities.filter(
        (opportunity) =>
          opportunity.verificationStatus === "Under Review"
      ).length,
      description: "Awaiting review",
      color: "text-yellow-300",
    },
    {
      label: "Unverified",
      value: allOpportunities.filter(
        (opportunity) =>
          opportunity.verificationStatus === "Unverified"
      ).length,
      description: "Not yet reviewed",
      color: "text-orange-400",
    },
    {
      label: "Expired & Archived",
      value: inactive.length,
      description: "Inactive opportunities",
      color: "text-slate-400",
    },
    {
      label: "Featured",
      value: featured.length,
      description: "Selected for promotion",
      color: "text-yellow-300",
    },
    {
      label: "Needs Review",
      value: needsReview.length,
      description: "Unverified or under review",
      color: "text-orange-400",
    },
    {
      label: "Registered Users",
      value: 0,
      description: "User accounts registered",
      color: "text-purple-300",
    },
  ];


  return (
    <main className="min-h-screen bg-[#101F35] px-6 py-16 text-[#F4F0E5]">
      <div className="mx-auto max-w-7xl">

        {/* COMMAND CENTER HEADER */}
        <section className="relative mb-14 overflow-hidden border border-blue-300/20 bg-[#142640]">
          {/* Blueprint grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(#8CB9E8 1px, transparent 1px), linear-gradient(90deg, #8CB9E8 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          <div className="relative p-7 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]" />
                <p className="font-mono text-xs tracking-[0.3em] text-emerald-300">
                  SYSTEM ONLINE
                </p>
              </div>

              <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
                OPERATIONAL DASHBOARD / 001
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.35em] text-orange-400">
                  OPPORTUNITY ENGINE / COMMAND CENTER
                </p>

                <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
                  CONTROL
                  <br />
                  <span className="text-orange-400">ROOM.</span>
                </h1>

                <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">
                  Monitor the opportunity pipeline, manage submissions, maintain
                  verification standards, and keep the engine moving.
                </p>
              </div>

              <div className="border-l-2 border-orange-400 py-2 pl-5">
                <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
                  ACTIVE MODULE
                </p>
                <p className="mt-2 text-lg font-bold text-[#F4F0E5]">
                  PIPELINE MANAGEMENT
                </p>
                <p className="mt-2 font-mono text-xs text-blue-300">
                  {allOpportunities.length} TOTAL RECORDS
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-4 border-t border-white/10 pt-7 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <label
                  htmlFor="opportunity-search"
                  className="mb-3 block font-mono text-xs tracking-[0.2em] text-blue-300"
                >
                  <span className="text-orange-400">01 /</span> SEARCH THE PIPELINE
                </label>

                <input
                  id="opportunity-search"
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search name, organizer, category, industry, or skill..."
                  className="w-full border border-white/15 bg-[#101F35] px-5 py-4 text-sm text-[#F4F0E5] outline-none transition-colors placeholder:text-slate-500 focus:border-blue-300"
                />
              </div>

              <button
               type="button"
                onClick={() => {
                  setEditingOpportunity(null);
                  setIsCreatingOpportunity(true);
                }}
                className="border border-orange-400 bg-orange-400 px-7 py-4 text-xs font-black tracking-[0.15em] text-[#101F35] transition-all hover:bg-transparent hover:text-orange-400"
              >
                + CREATE OPPORTUNITY
              </button>
            </div>
          </div>
        
          <div className="relative flex flex-wrap justify-between gap-3 border-t border-white/10 bg-[#101F35]/60 px-7 py-4 font-mono text-[9px] tracking-[0.2em] text-slate-500 md:px-10">
            <span>OE / ADMINISTRATIVE SYSTEM</span>
            <span>ACCESS / CONTROL ROOM</span>
          </div>
        </section>
        {isCreatingOpportunity && (
          <section
            className="relative mb-14 overflow-hidden border border-orange-400/40 bg-[#142640] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:p-8"
            style={{
              backgroundImage:
                "linear-gradient(rgba(140,185,232,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(140,185,232,0.035) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.25em] text-orange-400">
                  07 / OPPORTUNITY INTAKE SYSTEM
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#F4F0E5] md:text-4xl">
                  CREATE NEW OPPORTUNITY<span className="text-orange-400">.</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsCreatingOpportunity(false)}
                className="border border-white/20 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:bg-white/10"
              >
                CLOSE FORM
              </button>
            </div>

            <p className="mb-8 max-w-3xl border-l-2 border-blue-300/40 pl-4 text-sm leading-7 text-slate-300">
              Enter the details for a new opportunity. New submissions
              will begin with an Unverified status.
            </p>
            <div className="mt-8">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    01 / OPPORTUNITY NAME
  </label>

  <input
    type="text"
    value={newOpportunity.name}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        name: event.target.value,
      }))
    }
    placeholder="Enter opportunity name"
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    02 / ORGANIZER
  </label>

  <input
    type="text"
    value={newOpportunity.organizer}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        organizer: event.target.value,
      }))
    }
    placeholder="Enter organizer name"
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    03 / DESCRIPTION
  </label>

  <textarea
    value={newOpportunity.description}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        description: event.target.value,
      }))
    }
    placeholder="Describe the opportunity, what participants will do, and what they can gain."
    rows={4}
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />
</div>
            <div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    04 / OPPORTUNITY CATEGORY
  </label>

  <select
    value={newOpportunity.category}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        category: event.target.value as Opportunity["category"],
      }))
    }
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
  >
    {OPPORTUNITY_CATEGORIES.map((category) => (
  <option key={category} value={category}>
    {category}
  </option>
))}
  </select>
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    05 / INDUSTRIES
  </label>

  <input
    type="text"
    value={newOpportunity.industries.join(", ")}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        industries: event.target.value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      }))
    }
    placeholder="e.g. Gaming, Film, Technology, Design"
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />

  <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
    INPUT FORMAT // SEPARATE MULTIPLE INDUSTRIES WITH COMMAS
  </p>
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    06 / SKILLS
  </label>

  <input
    type="text"
    value={newOpportunity.skills.join(", ")}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        skills: event.target.value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      }))
    }
    placeholder="e.g. 3D Modeling, Coding, Leadership, Networking"
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />

  <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
    INPUT FORMAT // SEPARATE MULTIPLE SKILLS WITH COMMAS
  </p>
</div>
            <div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    07 / ATTENDANCE FORMAT
  </label>

  <select
    value={newOpportunity.format}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        format: event.target.value as Opportunity["format"],
      }))
    }
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
  >
    <option value="Virtual">Virtual</option>
    <option value="In Person">In Person</option>
    <option value="Hybrid">Hybrid</option>
  </select>
</div>

<div className="mt-5 border border-blue-300/15 bg-[#0D1B2E]/70 p-4">
  <label className="flex cursor-pointer items-center gap-3 text-sm font-mono tracking-wider text-slate-300">
    <input
      type="checkbox"
      checked={newOpportunity.virtualAttendance}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          virtualAttendance: event.target.checked,
        }))
      }
      className="h-5 w-5 accent-orange-400"
    />
    <span>
      08 / VIRTUAL ATTENDANCE AVAILABLE
    </span>
  </label>
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    09 / OPPORTUNITY COST
  </label>

  <select
    value={newOpportunity.cost}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        cost: event.target.value as Opportunity["cost"],
      }))
    }
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
  >
    <option value="Free">Free</option>
    <option value="Paid">Paid</option>
    <option value="Varies">Varies</option>
    <option value="Unknown">Unknown</option>
  </select>
</div>
            <div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    10 / COST DETAILS
  </label>

  <input
    type="text"
    value={newOpportunity.costDetails}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        costDetails: event.target.value,
      }))
    }
    placeholder="e.g. Free for students, $25 registration, Scholarships available"
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />

  <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
    TRANSPARENCY // INCLUDE FEES, DISCOUNTS, OR FINANCIAL SUPPORT
  </p>
</div>

<div className="mt-7">
  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    11 / ELIGIBILITY REQUIREMENTS
  </label>

  <textarea
    value={newOpportunity.eligibility}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        eligibility: event.target.value,
      }))
    }
    placeholder="Describe who can participate, including student, membership, age, or experience requirements."
    rows={4}
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
  />

  <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
    ACCESS CONTROL // STATE ALL PARTICIPATION REQUIREMENTS CLEARLY
  </p>
</div>

<div className="mt-5 border border-orange-400/20 bg-[#0D1B2E]/70 p-4">
  <label className="flex cursor-pointer items-center gap-3 text-sm font-mono tracking-wider text-slate-300">
    <input
      type="checkbox"
      checked={newOpportunity.membershipRequired}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          membershipRequired: event.target.checked,
        }))
      }
      className="h-5 w-5 accent-orange-400"
    />
    <span>
      12 / NSCS MEMBERSHIP REQUIRED
    </span>
  </label>
</div>
            <div className="mt-8 border-t border-blue-300/20 pt-7">
  <p className="mb-6 font-mono text-xs font-bold tracking-[0.25em] text-orange-400">
    TIMELINE / SCHEDULE & DEADLINES
  </p>

  <div className="mt-6">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      13 / EVENT START DATE
    </label>

    <input
      type="date"
      value={newOpportunity.eventStartDate ?? ""}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          eventStartDate: event.target.value || null,
        }))
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
    />
  </div>

  <div className="mt-7">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      14 / EVENT END DATE
    </label>

    <input
      type="date"
      value={newOpportunity.eventEndDate ?? ""}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          eventEndDate: event.target.value || null,
        }))
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
    />
  </div>

  <div className="mt-7">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      15 / REGISTRATION DEADLINE
    </label>

    <input
      type="date"
      value={newOpportunity.registrationDeadline ?? ""}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          registrationDeadline: event.target.value || null,
        }))
      }
      className="w-full border border-orange-400/30 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      DEADLINE TRACKING // ENTER THE FINAL DATE TO REGISTER
    </p>
  </div>
</div>
            <div className="mt-8 border-t border-blue-300/20 pt-7">
  <p className="mb-6 font-mono text-xs font-bold tracking-[0.25em] text-orange-400">
    ACCESS / REGISTRATION & LINKS
  </p>

  <div className="mt-6">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      16 / REGISTRATION REQUIREMENT
    </label>

    <select
      value={newOpportunity.registrationRequirement ?? "Unconfirmed"}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          registrationRequirement: event.target.value as
            | "Required"
            | "Not Required"
            | "Unconfirmed",
        }))
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
    >
      <option value="Unconfirmed">Unconfirmed</option>
      <option value="Required">Registration Required</option>
      <option value="Not Required">Registration Not Required</option>
    </select>
  </div>

  <div className="mt-7">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      17 / INFORMATION URL
    </label>

    <input
      type="url"
      value={newOpportunity.informationUrl}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          informationUrl: event.target.value,
        }))
      }
      placeholder="https://example.com/event-details"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      SOURCE LINK // OFFICIAL OPPORTUNITY DETAILS
    </p>
  </div>

  <div className="mt-7">
    <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
      18 / REGISTRATION URL
    </label>

    <input
      type="url"
      value={newOpportunity.registrationUrl}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          registrationUrl: event.target.value,
        }))
      }
      placeholder="https://example.com/register"
      className="w-full border border-orange-400/30 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      ACTION LINK // DIRECT PARTICIPATION OR SIGN-UP
    </p>
  </div>
</div>
            <div className="mt-7 border-t border-blue-300/20 pt-7">
  <p className="mb-6 font-mono text-xs font-bold tracking-[0.25em] text-orange-400">
    CLASSIFICATION / ORGANIZATION RELATIONSHIP
  </p>

  <label className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300">
    19 / NSCS RELATIONSHIP
  </label>

  <select
    value={newOpportunity.nscsRelationship}
    onChange={(event) =>
      setNewOpportunity((current) => ({
        ...current,
        nscsRelationship: event.target.value as Opportunity["nscsRelationship"],
      }))
    }
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
  >
    <option value="National NSCS">National NSCS</option>
    <option value="Chapter">Chapter</option>
    <option value="External">External</option>
    <option value="None">None</option>
  </select>
</div>
{/* Discovery and source intelligence */}
<div className="mt-8 border-t border-blue-300/20 pt-7">
  <p className="mb-6 font-mono text-xs font-bold tracking-[0.25em] text-orange-400">
    DISCOVERY / SOURCE INTELLIGENCE
  </p>

  {/* Discovery method */}
  <div className="mt-6">
    <label
      htmlFor="create-discovery-method"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      20 / DISCOVERY METHOD
    </label>

    <select
      id="create-discovery-method"
      value={
        newOpportunity.discovery?.discoveryMethod ??
        "Manual Entry"
      }
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          discovery: {
            ...(current.discovery ?? createDefaultDiscovery()),
            discoveryMethod:
              event.target.value as DiscoveryMethod,
          },
        }))
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-orange-400 focus:bg-[#101F35]"
    >
      {DISCOVERY_METHODS.map((method) => (
        <option key={method} value={method}>
          {method}
        </option>
      ))}
    </select>
  </div>

  {/* Original discovery source */}
  <div className="mt-7">
    <label
      htmlFor="create-discovery-source"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      21 / DISCOVERY SOURCE
    </label>

    <input
      id="create-discovery-source"
      type="text"
      value={newOpportunity.discovery?.discoverySource ?? ""}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          discovery: {
            ...(current.discovery ?? createDefaultDiscovery()),
            discoverySource: event.target.value,
          },
        }))
      }
      placeholder="Original website, spreadsheet, or organization"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      PROVENANCE // IDENTIFY THE ORIGINAL DISCOVERY SOURCE
    </p>
  </div>

  {/* Initial discovery notes */}
  <div className="mt-7">
    <label
      htmlFor="create-discovery-notes"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      22 / DISCOVERY NOTES
    </label>

    <textarea
      id="create-discovery-notes"
      value={newOpportunity.discovery?.discoveryNotes ?? ""}
      onChange={(event) =>
        setNewOpportunity((current) => ({
          ...current,
          discovery: {
            ...(current.discovery ?? createDefaultDiscovery()),
            discoveryNotes: event.target.value,
          },
        }))
      }
      placeholder="Record initial observations and relevant discovery context."
      rows={4}
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-orange-400 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      INTELLIGENCE // RETAIN FINDINGS FOR FUTURE VERIFICATION
    </p>
  </div>
</div>
<div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-blue-300/20 pt-7">
  <div>
    <p className="font-mono text-xs font-bold tracking-[0.2em] text-orange-400">
      INTAKE COMPLETE / READY FOR SUBMISSION
    </p>
    <p className="mt-2 text-xs text-slate-400">
      New opportunities enter the pipeline as Unverified.
    </p>
  </div>

  <div className="flex flex-wrap gap-3">
    <button
      type="button"
      onClick={handleCreateOpportunity}
      disabled={
        !newOpportunity.name.trim() ||
        !newOpportunity.organizer.trim() ||
        !newOpportunity.description.trim()
      }
      className="border border-orange-400 bg-orange-400 px-7 py-4 font-mono text-xs font-bold tracking-[0.15em] text-[#101F35] transition-all hover:bg-orange-300 hover:border-orange-300 disabled:cursor-not-allowed disabled:opacity-40"
    >
      CREATE OPPORTUNITY →
    </button>

    <button
      type="button"
      onClick={() => setIsCreatingOpportunity(false)}
      className="border border-blue-300/25 bg-[#0D1B2E] px-7 py-4 font-mono text-xs font-bold tracking-[0.15em] text-slate-300 transition-all hover:border-blue-300/60 hover:text-[#F4F0E5]"
    >
      CANCEL
    </button>
  </div>
</div>
</section>
    )}
        {editingOpportunity && (
          <section
  className="relative mb-14 overflow-hidden border border-blue-300/40 bg-[#142640] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:p-8"
  style={{
    backgroundImage:
      "linear-gradient(rgba(140,185,232,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(140,185,232,0.035) 1px, transparent 1px)",
    backgroundSize: "28px 28px",
  }}
>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-blue-300/20 pb-6">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.25em] text-blue-300">
                  RECORD MODIFICATION / ACTIVE EDITOR
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#F4F0E5] md:text-4xl">
                  EDIT OPPORTUNITY<span className="text-blue-300">.</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setEditingOpportunity(null)}
                className="border border-white/20 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:bg-white/10"
              >
                CLOSE EDITOR
              </button>
            </div>

            <div className="mt-2 border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-blue-300/15 pb-4">
    <div>
      <p className="font-mono text-xs font-bold tracking-[0.25em] text-blue-300">
        ACTIVE RECORD / MODIFICATION
      </p>

      <p className="mt-2 text-sm text-slate-400">
        Currently selected opportunity
      </p>
    </div>

    <span className="border border-blue-300/30 px-3 py-2 font-mono text-[10px] tracking-widest text-blue-300">
      EDIT MODE
    </span>
  </div>

  <div className="mt-5">
    <label
      htmlFor="edit-opportunity-name"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      01 / OPPORTUNITY NAME
    </label>

    <input
      id="edit-opportunity-name"
      type="text"
      value={editingOpportunity.name}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          name: event.target.value,
        })
      }
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    />
  </div>
</div>

              <div className="mt-5 border-l-2 border-blue-300/40 bg-[#0D1B2E]/60 px-4 py-3">
  <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
    CURRENT ORGANIZER
  </p>
  <p className="mt-1 text-sm text-slate-300">
    {editingOpportunity.organizer}
  </p>
</div>

<div className="mt-7">
  <label
    htmlFor="edit-opportunity-organizer"
    className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
  >
    02 / ORGANIZER
  </label>

  <input
    id="edit-opportunity-organizer"
    type="text"
    value={editingOpportunity.organizer}
    onChange={(event) =>
      setEditingOpportunity({
        ...editingOpportunity,
        organizer: event.target.value,
      })
    }
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
  />
</div>

<div className="mt-7">
  <label
    htmlFor="edit-opportunity-description"
    className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
  >
    03 / DESCRIPTION
  </label>

  <textarea
    id="edit-opportunity-description"
    value={editingOpportunity.description}
    onChange={(event) =>
      setEditingOpportunity({
        ...editingOpportunity,
        description: event.target.value,
      })
    }
    rows={5}
    className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
  />
</div>
              
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      RECORD CLASSIFICATION
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      INDUSTRY & SKILL PROFILE
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Define the opportunity's category, industries, and required skills.
    </p>
  </div>

  <div className="mt-5">
    <label
      htmlFor="edit-opportunity-category"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      04 / OPPORTUNITY CATEGORY
    </label>

    <select
      id="edit-opportunity-category"
      value={editingOpportunity.category}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          category: event.target.value as Opportunity["category"],
        })
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    >
      {OPPORTUNITY_CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  </div>

  <div className="mt-7">
    <label
      htmlFor="edit-opportunity-industries"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      05 / INDUSTRIES
    </label>

    <textarea
      id="edit-opportunity-industries"
      value={editingOpportunity.industries.join(",")}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          industries: event.target.value.split(","),
        })
      }
      rows={3}
      placeholder="Game Development, Film, Animation, Technology"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      SEPARATE EACH INDUSTRY WITH A COMMA
    </p>
  </div>

  <div className="mt-7">
    <label
      htmlFor="edit-opportunity-skills"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      06 / SKILLS
    </label>

    <textarea
      id="edit-opportunity-skills"
      value={editingOpportunity.skills.join(",")}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          skills: event.target.value.split(","),
        })
      }
      rows={3}
      placeholder="Networking, Portfolio Development, Communication"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      SEPARATE EACH SKILL WITH A COMMA
    </p>
  </div>
</div>

            
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      ACCESS CONFIGURATION
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      ATTENDANCE & DELIVERY
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Configure how participants can access this opportunity.
    </p>
  </div>

  <div className="mt-5">
    <label
      htmlFor="edit-opportunity-format"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      07 / ATTENDANCE FORMAT
    </label>

    <select
      id="edit-opportunity-format"
      value={editingOpportunity.format}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          format: event.target.value as Opportunity["format"],
        })
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    >
      <option value="Virtual">Virtual</option>
      <option value="In Person">In Person</option>
      <option value="Hybrid">Hybrid</option>
    </select>
  </div>

  <div className="mt-7 border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-blue-300">
          08 / REMOTE ACCESS
        </p>
        <p className="mt-2 text-sm font-bold text-[#F4F0E5]">
          VIRTUAL ATTENDANCE AVAILABLE
        </p>
      </div>

      <span className="border border-blue-300/30 px-3 py-1 font-mono text-[10px] tracking-widest text-blue-300">
        ACCESS OPTION
      </span>
    </div>

    <label
      htmlFor="edit-virtual-attendance"
      className="mt-5 flex cursor-pointer items-center gap-3 border border-blue-300/15 bg-[#101F35] p-4"
    >
      <input
        id="edit-virtual-attendance"
        type="checkbox"
        checked={editingOpportunity.virtualAttendance}
        onChange={(event) =>
          setEditingOpportunity({
            ...editingOpportunity,
            virtualAttendance: event.target.checked,
          })
        }
        className="h-5 w-5 accent-blue-300"
      />

      <span className="text-sm font-semibold text-[#F4F0E5]">
        Enable virtual attendance
      </span>
    </label>

    <p className="mt-3 text-xs leading-5 text-slate-400">
      Enable this when participants can attend virtually.
    </p>
  </div>
</div>

           
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      FINANCIAL ACCESS CONFIGURATION
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      COST & INVESTMENT
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Make participation costs clear and transparent.
    </p>
  </div>

  <div className="mt-5">
    <label
      htmlFor="edit-opportunity-cost"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      09 / OPPORTUNITY COST
    </label>

    <select
      id="edit-opportunity-cost"
      value={editingOpportunity.cost}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          cost: event.target.value as Opportunity["cost"],
        })
      }
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    >
      <option value="Free">Free</option>
      <option value="Paid">Paid</option>
      <option value="Varies">Varies</option>
      <option value="Unknown">Unknown</option>
    </select>
  </div>

  <div className="mt-7">
    <label
      htmlFor="edit-opportunity-cost-details"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      10 / COST DETAILS
    </label>

    <textarea
      id="edit-opportunity-cost-details"
      value={editingOpportunity.costDetails}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          costDetails: event.target.value,
        })
      }
      rows={4}
      placeholder="Enter pricing information, fees, scholarships, or other cost details."
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      INCLUDE FEES, FUNDING OPTIONS, DISCOUNTS, OR OTHER FINANCIAL DETAILS
    </p>
  </div>
</div>

          
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      PARTICIPATION CONFIGURATION
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      ELIGIBILITY & MEMBERSHIP
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Clarify who can participate and whether membership is required.
    </p>
  </div>

  <div className="mt-5">
    <label
      htmlFor="edit-opportunity-eligibility"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      11 / ELIGIBILITY REQUIREMENTS
    </label>

    <textarea
      id="edit-opportunity-eligibility"
      value={editingOpportunity.eligibility}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          eligibility: event.target.value,
        })
      }
      rows={4}
      placeholder="Describe who can participate and any eligibility requirements."
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      SPECIFY AGE, EDUCATION, EXPERIENCE, LOCATION, OR OTHER REQUIREMENTS
    </p>
  </div>

  <div className="mt-7 border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-blue-300">
      12 / MEMBERSHIP ACCESS
    </p>

    <label
      htmlFor="edit-membership-required"
      className="mt-4 flex cursor-pointer items-center gap-3 border border-blue-300/15 bg-[#101F35] p-4"
    >
      <input
        id="edit-membership-required"
        type="checkbox"
        checked={editingOpportunity.membershipRequired}
        onChange={(event) =>
          setEditingOpportunity({
            ...editingOpportunity,
            membershipRequired: event.target.checked,
          })
        }
        className="h-5 w-5 accent-blue-300"
      />

      <span className="text-sm font-semibold text-[#F4F0E5]">
        Membership required to participate
      </span>
    </label>

    <p className="mt-3 text-xs leading-5 text-slate-400">
      Enable this when membership is required to participate.
    </p>
  </div>
</div>

          
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      TIMELINE CONTROL SYSTEM
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      SCHEDULE & DEADLINES
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Establish the event timeline and participant registration window.
    </p>
  </div>

  <div className="grid gap-5 md:grid-cols-2">
    <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5">
      <label
        htmlFor="edit-event-start-date"
        className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
      >
        13 / EVENT START DATE
      </label>

      <input
        id="edit-event-start-date"
        type="date"
        value={editingOpportunity.eventStartDate ?? ""}
        onChange={(event) => {
          const newStartDate = event.target.value || null;

          setEditingOpportunity({
            ...editingOpportunity,
            eventStartDate: newStartDate,
            eventEndDate:
              !editingOpportunity.eventEndDate ||
              editingOpportunity.eventEndDate ===
                editingOpportunity.eventStartDate
                ? newStartDate
                : editingOpportunity.eventEndDate,
          });
        }}
        className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
      />
    </div>

    <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5">
      <label
        htmlFor="edit-event-end-date"
        className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
      >
        14 / EVENT END DATE
      </label>

      <input
        id="edit-event-end-date"
        type="date"
        value={
          editingOpportunity.eventEndDate ??
          editingOpportunity.eventStartDate ??
          ""
        }
        onChange={(event) => {
          const newEndDate = event.target.value || null;
          const startDate = editingOpportunity.eventStartDate;

          setEditingOpportunity({
            ...editingOpportunity,
            eventEndDate:
              newEndDate && startDate && newEndDate < startDate
                ? startDate
                : newEndDate,
          });
        }}
        min={editingOpportunity.eventStartDate ?? undefined}
        className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
      />

      <p className="mt-3 text-xs leading-5 text-slate-400">
        Defaults to the start date. Change it only when the event spans multiple days.
      </p>
    </div>
  </div>

  <div className="mt-7 border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-blue-300">
      REGISTRATION WINDOW
    </p>

    <label
      htmlFor="edit-registration-deadline"
      className="mb-3 mt-4 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      15 / REGISTRATION DEADLINE
    </label>

    <input
      id="edit-registration-deadline"
      type="date"
      value={editingOpportunity.registrationDeadline ?? ""}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          registrationDeadline: event.target.value || null,
        })
      }
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    />

    <p className="mt-3 text-xs leading-5 text-slate-400">
      Set the final date participants can register for this opportunity.
    </p>
  </div>
</div>


            
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      RESOURCE & LINK MANAGEMENT
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      REGISTRATION & INFORMATION
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Connect participants to verified opportunity details and registration resources.
    </p>
  </div>

  <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <label
      htmlFor="edit-registration-requirement"
      className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      16 / REGISTRATION REQUIREMENT
    </label>

    <select
      id="edit-registration-requirement"
      value={editingOpportunity.registrationRequirement ?? "Unconfirmed"}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          registrationRequirement: event.target.value as
            | "Required"
            | "Not Required"
            | "Unconfirmed",
        })
      }
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-sm text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    >
      <option value="Unconfirmed">Unconfirmed</option>
      <option value="Required">Registration Required</option>
      <option value="Not Required">Registration Not Required</option>
    </select>

    <p className="mt-3 text-xs leading-5 text-slate-400">
      Leave as unconfirmed when registration requirements have not been verified.
    </p>
  </div>

  <div className="mt-7">
    <label
      htmlFor="edit-registration-url"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      17 / REGISTRATION URL
    </label>

    <input
      id="edit-registration-url"
      type="url"
      value={editingOpportunity.registrationUrl}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          registrationUrl: event.target.value,
        })
      }
      placeholder="https://example.com/register"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      OFFICIAL REGISTRATION DESTINATION
    </p>
  </div>

  <div className="mt-7">
    <label
      htmlFor="edit-information-url"
      className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      18 / EVENT INFORMATION URL
    </label>

    <input
      id="edit-information-url"
      type="url"
      value={editingOpportunity.informationUrl}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          informationUrl: event.target.value,
        })
      }
      placeholder="https://example.com/event"
      className="w-full border border-blue-300/20 bg-[#0D1B2E] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300 focus:bg-[#101F35]"
    />

    <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
      OFFICIAL EVENT PAGE OR INFORMATION SOURCE
    </p>
  </div>
</div>

          
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      ORGANIZATION CONFIGURATION
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      NSCS RELATIONSHIP
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Identify the organization's relationship to the National Society of Collegiate Scholars.
    </p>
  </div>

  <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <label
      htmlFor="edit-nscs-relationship"
      className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      19 / ORGANIZATION RELATIONSHIP
    </label>

    <select
      id="edit-nscs-relationship"
      value={editingOpportunity.nscsRelationship}
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          nscsRelationship: event.target.value as Opportunity["nscsRelationship"],
        })
      }
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    >
      <option value="National NSCS">National NSCS</option>
      <option value="Chapter">Chapter</option>
      <option value="External">External</option>
      <option value="None">None</option>
    </select>

    <p className="mt-3 font-mono text-[10px] tracking-wider text-slate-500">
      CLASSIFY THE OPPORTUNITY'S ORGANIZATIONAL CONNECTION
    </p>
  </div>
</div>

{/* Discovery and source intelligence */}
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      DISCOVERY / SOURCE INTELLIGENCE
    </p>

    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      DISCOVERY & PROVENANCE
    </h3>

    <p className="mt-1 text-sm text-slate-400">
      Manage the original discovery source and initial
      intelligence associated with this opportunity.
    </p>
  </div>

  <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">

    {/* Discovery method */}
    <label
      htmlFor="edit-discovery-method"
      className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      20 / DISCOVERY METHOD
    </label>

    <select
      id="edit-discovery-method"
      value={
        editingOpportunity.discovery?.discoveryMethod ??
        "Unknown"
      }
      onChange={(event) =>
        setEditingOpportunity({
          ...editingOpportunity,
          discovery: {
            ...(editingOpportunity.discovery ??
              createDefaultDiscovery()),
            discoveryMethod:
              event.target.value as DiscoveryMethod,
          },
        })
      }
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    >
      {DISCOVERY_METHODS.map((method) => (
        <option key={method} value={method}>
          {method}
        </option>
      ))}
    </select>

    {/* Original discovery source */}
    <div className="mt-7">
      <label
        htmlFor="edit-discovery-source"
        className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
      >
        21 / DISCOVERY SOURCE
      </label>

      <input
        id="edit-discovery-source"
        type="text"
        value={
          editingOpportunity.discovery?.discoverySource ?? ""
        }
        onChange={(event) =>
          setEditingOpportunity({
            ...editingOpportunity,
            discovery: {
              ...(editingOpportunity.discovery ??
                createDefaultDiscovery()),
              discoverySource: event.target.value,
            },
          })
        }
        placeholder="Original website, spreadsheet, or organization"
        className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-blue-300"
      />

      <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
        PROVENANCE // ORIGINAL DISCOVERY SOURCE
      </p>
    </div>

    {/* Initial discovery notes */}
    <div className="mt-7">
      <label
        htmlFor="edit-discovery-notes"
        className="mb-2 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
      >
        22 / DISCOVERY NOTES
      </label>

      <textarea
        id="edit-discovery-notes"
        value={
          editingOpportunity.discovery?.discoveryNotes ?? ""
        }
        onChange={(event) =>
          setEditingOpportunity({
            ...editingOpportunity,
            discovery: {
              ...(editingOpportunity.discovery ??
                createDefaultDiscovery()),
              discoveryNotes: event.target.value,
            },
          })
        }
        placeholder="Record initial observations and relevant discovery context."
        rows={4}
        className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all placeholder:text-slate-500 focus:border-blue-300"
      />

      <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500">
        INTELLIGENCE // DISCOVERY OBSERVATIONS AND CONTEXT
      </p>
    </div>
  </div>
</div>
          
<div className="mt-8 border-t border-blue-300/15 pt-7">
  <div className="mb-6">
    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
      SYSTEM CONTROL / FINAL REVIEW
    </p>
    <h3 className="mt-2 text-lg font-bold text-[#F4F0E5]">
      VERIFICATION & RECORD STATUS
    </h3>
    <p className="mt-1 text-sm text-slate-400">
      Manage the approval state and public visibility of this opportunity.
    </p>
  </div>

  <div className="border border-blue-300/20 bg-[#0D1B2E]/80 p-5 md:p-6">
    <label
      htmlFor="edit-verification-status"
      className="mb-3 block font-mono text-xs font-bold tracking-[0.2em] text-blue-300"
    >
      VERIFICATION STATUS
    </label>

    <select
      id="edit-verification-status"
      value={editingOpportunity.verificationStatus}
      onChange={(event) => {
        const nextStatus = event.target.value as Opportunity["verificationStatus"];

        if (nextStatus === "Verified") {
          const issues = getVerificationIssues(editingOpportunity);

          if (issues.length > 0) {
            setVerificationIssues({
              opportunityId: editingOpportunity.id,
              issues,
            });
            return;
          }

          setVerificationIssues(null);
        }

        setEditingOpportunity({
          ...editingOpportunity,
          verificationStatus: nextStatus,
        });
      }}
      className="w-full border border-blue-300/20 bg-[#101F35] px-4 py-4 text-[#F4F0E5] outline-none transition-all focus:border-blue-300"
    >
      <option value="Unverified">Unverified</option>
      <option value="Under Review">Under Review</option>
      <option value="Verified">Verified</option>
      <option value="Expired">Expired</option>
      <option value="Archived">Archived</option>
    </select>

    <div className="mt-4 border-l-2 border-blue-300/40 bg-[#101F35] px-4 py-3">
      <p className="font-mono text-[10px] tracking-widest text-blue-300">
        PUBLIC VISIBILITY
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-400">
        Verified opportunities are eligible to appear on Radar.
      </p>
    </div>
  </div>
</div>

<div className="mt-8 border border-blue-300/30 bg-[#0D1B2E] p-5 md:p-7">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
    <div>
      <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-blue-300">
        RECORD MODIFICATION / FINAL ACTION
      </p>
      <h3 className="mt-2 text-xl font-black text-[#F4F0E5]">
        COMMIT CHANGES<span className="text-blue-300">.</span>
      </h3>
    </div>

    <span className="border border-blue-300/30 px-3 py-2 font-mono text-[10px] tracking-widest text-blue-300">
      EDIT MODE
    </span>
  </div>

  <p className="mb-6 max-w-2xl text-sm leading-6 text-slate-400">
    Review your changes before saving. Your updated opportunity details will be applied to the existing record.
  </p>

  <div className="flex flex-wrap gap-3">
    <button
      type="button"
      onClick={() => {
        updateOpportunity(editingOpportunity.id, {
          ...editingOpportunity,
          industries: editingOpportunity.industries
            .map((industry) => industry.trim())
            .filter(Boolean),
          skills: editingOpportunity.skills
            .map((skill) => skill.trim())
            .filter(Boolean),
          eventEndDate:
            editingOpportunity.eventEndDate ??
            editingOpportunity.eventStartDate,
        });
        setEditingOpportunity(null);
      }}
      className="bg-blue-300 px-7 py-4 text-xs font-black tracking-[0.2em] text-[#101F35] transition-all hover:bg-[#F4F0E5]"
    >
      SAVE CHANGES →
    </button>

    <button
      type="button"
      onClick={() => setEditingOpportunity(null)}
      className="border border-white/20 px-7 py-4 text-xs font-bold tracking-[0.2em] text-slate-300 transition-all hover:border-blue-300/50 hover:bg-white/5 hover:text-[#F4F0E5]"
    >
      CANCEL
    </button>
  </div>

  <div className="mt-6 border-t border-white/10 pt-4">
    <p className="font-mono text-[10px] tracking-widest text-slate-500">
      OPPORTUNITY ENGINE // RECORD MANAGEMENT SYSTEM
    </p>
  </div>
</div>

          </section>
        )}

        {/* DASHBOARD STATISTICS */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
        01 / SYSTEM METRICS
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Pipeline Overview
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        A live snapshot of the opportunity management system.
      </p>
    </div>

    <div className="border border-blue-300/20 bg-[#142640] px-4 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        DATA MODULE
      </p>
      <p className="mt-1 font-mono text-xs text-blue-300">
        OE / METRICS 001
      </p>
    </div>
  </div>

  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {stats.map((stat, index) => (
      <div
        key={stat.label}
        className="group relative overflow-hidden border border-white/10 bg-[#182E4B] p-6 transition-all duration-300 hover:border-blue-300/40 hover:bg-[#1C3555]"
      >
        <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 border border-blue-300/10 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
              METRIC / {String(index + 1).padStart(2, "0")}
            </p>

            <span className="h-1.5 w-1.5 bg-blue-300/60" />
          </div>

          <p className="mt-6 text-sm font-medium text-slate-300">
            {stat.label}
          </p>

          <p className={`mt-3 text-4xl font-black tracking-tight ${stat.color}`}>
            {stat.value}
          </p>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs leading-5 text-slate-500">
              {stat.description}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

        {searchQuery.trim() && filteredOpportunities.length === 0 && (
          <div className="mb-14 border border-blue-300/20 bg-[#182E4B] p-8 text-center">
            <p className="font-mono text-xs tracking-widest text-blue-300">
              SEARCH COMPLETE
            </p>
            <h2 className="mt-3 text-xl font-bold">
              NO MATCHING OPPORTUNITIES
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Try another name, organizer, category, industry, or skill.
            </p>
          </div>
        )}

        {/* VERIFICATION OPERATIONS */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
        02 / QUALITY CONTROL
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Verification Queue
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Review submissions, resolve outstanding issues, and authorize listings.
      </p>
    </div>

    <div className="border border-orange-400/30 bg-orange-400/5 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        AWAITING ACTION
      </p>
      <p className="mt-1 text-2xl font-black text-orange-400">
        {needsReview.length.toString().padStart(2, "0")}
        <span className="ml-2 text-xs font-normal tracking-widest">RECORDS</span>
      </p>
    </div>
  </div>

  <div className="overflow-hidden border border-orange-400/20 bg-[#142640]">
    <div className="flex items-center justify-between border-b border-white/10 bg-[#101F35]/70 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        OPPORTUNITY / REVIEW WORKSPACE
      </p>
      <span className="font-mono text-[9px] text-orange-400">
        OE / QC-002
      </span>
    </div>

    {needsReview.length > 0 ? (
      <div className="divide-y divide-white/10">
        {needsReview.map((opportunity, index) => (
          <div
            key={opportunity.id}
            className="group p-5 transition-colors hover:bg-[#1C3555]/70 md:p-6"
          >
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-orange-400/20 bg-orange-400/5 font-mono text-sm text-orange-400">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#F4F0E5]">
                    {opportunity.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {opportunity.category} <span className="mx-1 text-slate-600">/</span> {opportunity.organizer}
                  </p>

                  <p className="mt-3 font-mono text-[9px] tracking-[0.15em] text-slate-500">
                    RECORD ID / {opportunity.id}
                  </p>
                  <DiscoverySummary opportunity={opportunity} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-2 border border-orange-400/30 bg-orange-400/5 px-3 py-2 font-mono text-[10px] tracking-wider text-orange-400">
                  {opportunity.verificationStatus.toUpperCase()}
                </span>

                <button
                  type="button"
                  onClick={() => setEditingOpportunity(opportunity)}
                  className="border border-blue-300/40 px-3 py-2.5 text-[10px] font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  EDIT
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const issues = getVerificationIssues(opportunity);

                    if (issues.length > 0) {
                      setVerificationIssues({
                        opportunityId: opportunity.id,
                        issues,
                      });
                      return;
                    }

                    setVerificationIssues(null);
                    updateVerificationStatus(opportunity.id, "Verified");
                  }}
                  className="border border-emerald-400/40 px-3 py-2.5 text-[10px] font-bold tracking-wider text-emerald-400 transition-colors hover:bg-emerald-400 hover:text-[#101F35]"
                >
                  VERIFY
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateVerificationStatus(opportunity.id, "Under Review")
                  }
                  className="border border-blue-300/40 px-3 py-2.5 text-[10px] font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  REVIEW
                </button>

                <button
                  type="button"
                  onClick={() => toggleFeatured(opportunity.id)}
                  className={`border px-3 py-2.5 text-[10px] font-bold tracking-wider transition-colors ${
                    opportunity.featured
                      ? "border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#101F35]"
                      : "border-orange-400/40 text-orange-400 hover:bg-orange-400 hover:text-[#101F35]"
                  }`}
                >
                  {opportunity.featured ? "UNFEATURE" : "FEATURE"}
                </button>
              </div>
            </div>

            {verificationIssues?.opportunityId === opportunity.id && (
              <div className="mt-5 border border-orange-400/30 bg-[#101F35] p-5">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-orange-400" />
                  <p className="font-mono text-xs font-bold tracking-widest text-orange-400">
                    VERIFICATION BLOCKED
                  </p>
                </div>

                <p className="mt-3 text-sm text-slate-300">
                  Resolve the following issues before verifying:
                </p>

                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-400">
                  {verificationIssues.issues.map((issue, issueIndex) => (
                    <li key={issueIndex}>{issue}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setVerificationIssues(null)}
                  className="mt-5 border border-white/20 px-4 py-2 text-[10px] font-bold tracking-wider text-slate-300 transition-colors hover:bg-white/10"
                >
                  DISMISS
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    ) : (
      <div className="px-6 py-14 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-emerald-400">
          QUEUE CLEAR
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
          Nothing awaiting review.
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          All current submissions have moved through the review queue.
        </p>
      </div>
    )}
  </div>
</section>
        
        {/* VERIFIED OPPORTUNITIES WORKSPACE */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-emerald-400">
        03 / APPROVED INVENTORY
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Verified Opportunities
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Manage approved listings and select opportunities for the spotlight.
      </p>
    </div>

    <div className="border border-emerald-400/30 bg-emerald-400/5 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        APPROVED RECORDS
      </p>
      <p className="mt-1 text-2xl font-black text-emerald-400">
        {verified.length.toString().padStart(2, "0")}
      </p>
    </div>
  </div>

  <div className="overflow-hidden border border-emerald-400/20 bg-[#142640]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101F35]/70 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        APPROVED LISTINGS / MANAGEMENT
      </p>

      <span className="font-mono text-[9px] tracking-wider text-emerald-400">
        <span className="mr-2 inline-block h-1.5 w-1.5 bg-emerald-400" />
        VERIFICATION ACTIVE
      </span>
    </div>

    {verified.length > 0 ? (
      <div className="divide-y divide-white/10">
        {verified.map((opportunity, index) => (
          <div
            key={opportunity.id}
            className="group p-5 transition-colors hover:bg-[#1C3555]/70 md:p-6"
          >
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-emerald-400/20 bg-emerald-400/5 font-mono text-sm text-emerald-400">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-bold text-[#F4F0E5]">
                      {opportunity.name}
                    </h3>

                    <span className="border border-emerald-400/30 bg-emerald-400/5 px-2 py-1 font-mono text-[9px] tracking-wider text-emerald-400">
                      VERIFIED
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    {opportunity.category}
                    <span className="mx-2 text-slate-600">/</span>
                    {opportunity.organizer}
                  </p>

                  <p className="mt-3 font-mono text-[9px] tracking-[0.15em] text-slate-500">
                    RECORD ID / {opportunity.id}
                  </p>

                  <DiscoverySummary opportunity={opportunity} />

                  {opportunity.featured && (
                    <span className="mt-3 inline-flex items-center gap-2 border border-yellow-400/30 bg-yellow-400/5 px-3 py-1.5 font-mono text-[9px] tracking-wider text-yellow-300">
                      <span className="h-1.5 w-1.5 bg-yellow-400" />
                      SPOTLIGHT FEATURED
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOpportunity(opportunity)}
                  className="border border-blue-300/40 px-4 py-2.5 text-[10px] font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  EDIT LISTING
                </button>

                <button
                  type="button"
                  onClick={() => toggleFeatured(opportunity.id)}
                  className={`border px-4 py-2.5 text-[10px] font-bold tracking-wider transition-colors ${
                    opportunity.featured
                      ? "border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#101F35]"
                      : "border-orange-400/40 text-orange-400 hover:bg-orange-400 hover:text-[#101F35]"
                  }`}
                >
                  {opportunity.featured ? "REMOVE SPOTLIGHT" : "ADD TO SPOTLIGHT"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="px-6 py-14 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-emerald-400">
          INVENTORY PENDING
        </p>

        <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
          No approved listings yet.
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Verified opportunities will appear here once they pass quality control.
        </p>
      </div>
    )}
  </div>
</section>

        {/* ARCHIVE & RECOVERY CENTER */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
        04 / RECORD MANAGEMENT
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Archive & Recovery
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Manage expired listings and recover records that are ready to return.
      </p>
    </div>

    <div className="border border-white/15 bg-[#182E4B] px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        INACTIVE RECORDS
      </p>
      <p className="mt-1 text-2xl font-black text-[#F4F0E5]">
        {inactive.length.toString().padStart(2, "0")}
      </p>
    </div>
  </div>

  <div className="overflow-hidden border border-white/10 bg-[#142640]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101F35]/70 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        INACTIVE INVENTORY / RECOVERY WORKSPACE
      </p>

      <span className="font-mono text-[9px] tracking-wider text-slate-400">
        OE / ARCHIVE-004
      </span>
    </div>

    {inactive.length > 0 ? (
      <div className="divide-y divide-white/10">
        {inactive.map((opportunity, index) => (
          <div
            key={opportunity.id}
            className="group p-5 transition-colors hover:bg-[#1C3555]/60 md:p-6"
          >
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 bg-white/[0.03] font-mono text-sm text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#F4F0E5]">
                    {opportunity.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {opportunity.category}
                    <span className="mx-2 text-slate-600">/</span>
                    {opportunity.organizer}
                  </p>

                  <p className="mt-3 font-mono text-[9px] tracking-[0.15em] text-slate-500">
                    RECORD ID / {opportunity.id}
                  </p>

                  <span
                    className={`mt-3 inline-flex border px-3 py-1.5 font-mono text-[9px] tracking-wider ${
                      opportunity.verificationStatus === "Expired"
                        ? "border-orange-400/30 bg-orange-400/5 text-orange-300"
                        : "border-slate-400/30 bg-slate-400/5 text-slate-300"
                    }`}
                  >
                    {opportunity.verificationStatus.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOpportunity(opportunity)}
                  className="border border-blue-300/40 px-4 py-2.5 text-[10px] font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  EDIT RECORD
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const issues = getVerificationIssues(opportunity);

                    if (issues.length > 0) {
                      setVerificationIssues({
                        opportunityId: opportunity.id,
                        issues,
                      });
                      return;
                    }

                    setVerificationIssues(null);
                    updateVerificationStatus(opportunity.id, "Verified");
                  }}
                  className="border border-emerald-400/40 px-4 py-2.5 text-[10px] font-bold tracking-wider text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-[#101F35]"
                >
                  RESTORE TO VERIFIED
                </button>
              </div>
            </div>

            {verificationIssues?.opportunityId === opportunity.id && (
              <div className="mt-5 border border-orange-400/30 bg-[#101F35] p-5">
                <p className="font-mono text-xs font-bold tracking-widest text-orange-400">
                  RECOVERY BLOCKED
                </p>

                <p className="mt-3 text-sm text-slate-300">
                  Resolve the following issues before restoring this opportunity:
                </p>

                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-400">
                  {verificationIssues.issues.map((issue, issueIndex) => (
                    <li key={issueIndex}>{issue}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setVerificationIssues(null)}
                  className="mt-5 border border-white/20 px-4 py-2 text-[10px] font-bold tracking-wider text-slate-300 transition-colors hover:bg-white/10"
                >
                  DISMISS
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    ) : (
      <div className="px-6 py-14 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-emerald-400">
          ARCHIVE CLEAR
        </p>

        <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
          No inactive records.
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Expired and archived opportunities will appear here.
        </p>
      </div>
    )}
  </div>
</section>

        {/* SYSTEM AUDIT LOG */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-blue-300">
        05 / SYSTEM ACCOUNTABILITY
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Verification History
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Track status transitions and maintain a record of pipeline activity.
      </p>
    </div>

    <div className="border border-blue-300/30 bg-blue-300/5 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        RECORDED EVENTS
      </p>
      <p className="mt-1 text-2xl font-black text-blue-300">
        {verificationHistory.length.toString().padStart(2, "0")}
      </p>
    </div>
  </div>

  <div className="overflow-hidden border border-blue-300/20 bg-[#142640]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101F35]/70 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        OPERATIONAL LOG / STATUS TRANSITIONS
      </p>

      <span className="font-mono text-[9px] tracking-wider text-blue-300">
        OE / AUDIT-005
      </span>
    </div>

    {verificationHistory.length > 0 ? (
      <div className="divide-y divide-white/10">
        {verificationHistory.map((entry, index) => (
          <div
            key={entry.id}
            className="group flex gap-4 p-5 transition-colors hover:bg-[#1C3555]/60 md:gap-6 md:p-6"
          >
            <div className="flex shrink-0 flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center border border-blue-300/30 bg-blue-300/5 font-mono text-xs text-blue-300">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="mt-3 min-h-8 w-px flex-1 bg-blue-300/20" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
                    RECORD TRANSITION
                  </p>

                  <h3 className="mt-2 text-base font-bold text-[#F4F0E5]">
                    {entry.opportunityName}
                  </h3>
                </div>

                <span className="border border-white/10 px-3 py-1 font-mono text-[9px] tracking-wider text-slate-400">
                  LOGGED EVENT
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px]">
                <span className="border border-white/20 bg-white/[0.03] px-3 py-2 text-slate-300">
                  {entry.previousStatus.toUpperCase()}
                </span>

                <span className="text-orange-400">→</span>

                <span className="border border-blue-300/30 bg-blue-300/5 px-3 py-2 text-blue-300">
                  {entry.newStatus.toUpperCase()}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue-300" />

                <p className="font-mono text-[10px] tracking-wider text-slate-500">
                  {new Date(entry.changedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="px-6 py-14 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-blue-300">
          LOG STANDBY
        </p>

        <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
          No recorded transitions yet.
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Verification activity will appear here as opportunities move through the pipeline.
        </p>
      </div>
    )}
  </div>
</section>

        {/* SPOTLIGHT MANAGEMENT STUDIO */}
<section className="mb-16">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-mono text-[10px] tracking-[0.3em] text-yellow-300">
        06 / EDITORIAL PRIORITY
      </p>

      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#F4F0E5] sm:text-3xl">
        Spotlight Studio
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Curate the opportunities receiving featured placement across the platform.
      </p>
    </div>

    <div className="border border-yellow-400/30 bg-yellow-400/5 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        SPOTLIGHT INVENTORY
      </p>

      <p className="mt-1 text-2xl font-black text-yellow-300">
        {featured.length.toString().padStart(2, "0")}
      </p>
    </div>
  </div>

  <div className="overflow-hidden border border-yellow-400/20 bg-[#142640]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101F35]/70 px-5 py-3">
      <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
        FEATURED INVENTORY / CONTENT PRIORITY
      </p>

      <span className="font-mono text-[9px] tracking-wider text-yellow-300">
        OE / SPOTLIGHT-006
      </span>
    </div>

    {featured.length > 0 ? (
      <div className="grid gap-px bg-white/10 md:grid-cols-2">
        {featured.map((opportunity, index) => (
          <div
            key={opportunity.id}
            className="group relative overflow-hidden bg-[#182E4B] p-6 transition-colors hover:bg-[#1C3555]"
          >
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 border border-yellow-300/10 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[9px] tracking-[0.2em] text-yellow-300">
                  SPOTLIGHT / {String(index + 1).padStart(2, "0")}
                </p>

                <span className="border border-yellow-400/30 bg-yellow-400/5 px-2 py-1 font-mono text-[9px] tracking-wider text-yellow-300">
                  FEATURED
                </span>
              </div>

              <h3 className="mt-7 text-xl font-black leading-tight text-[#F4F0E5]">
                {opportunity.name}
              </h3>

              <p className="mt-3 text-sm text-slate-400">
                {opportunity.category}
                <span className="mx-2 text-slate-600">/</span>
                {opportunity.organizer}
              </p>

              <p className="mt-4 font-mono text-[9px] tracking-[0.15em] text-slate-500">
                RECORD ID / {opportunity.id}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setEditingOpportunity(opportunity)}
                  className="border border-blue-300/40 px-4 py-2.5 text-[10px] font-bold tracking-wider text-blue-300 transition-colors hover:bg-blue-300 hover:text-[#101F35]"
                >
                  EDIT OPPORTUNITY
                </button>

                <button
                  type="button"
                  onClick={() => toggleFeatured(opportunity.id)}
                  className="border border-yellow-400/40 px-4 py-2.5 text-[10px] font-bold tracking-wider text-yellow-300 transition-colors hover:bg-yellow-400 hover:text-[#101F35]"
                >
                  REMOVE FROM SPOTLIGHT
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="px-6 py-14 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-yellow-300">
          SPOTLIGHT STANDBY
        </p>

        <h3 className="mt-3 text-xl font-bold text-[#F4F0E5]">
          The spotlight is waiting.
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Feature a verified opportunity to give it priority placement.
        </p>
      </div>
    )}
  </div>
</section>

        {/* COMMAND CENTER FOOTER */}
        <footer className="relative mt-20 overflow-hidden border-t border-blue-300/20 bg-[#142640]">
          <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
            <div
             className="h-full w-full"
             style={{
              backgroundImage:
                 "linear-gradient(#8CB9E8 1px, transparent 1px), linear-gradient(90deg, #8CB9E8 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
            />
       </div>

        <div className="relative flex flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-orange-400">
              OPPORTUNITY ENGINE
            </p>

            <h2 className="mt-2 text-lg font-black tracking-tight text-[#F4F0E5]">
              TURN POTENTIAL INTO MOMENTUM.
            </h2>

            <p className="mt-2 font-mono text-[9px] tracking-[0.15em] text-slate-500">
              PIPELINE MANAGEMENT SYSTEM
            </p>
          </div>

          <div className="border-l border-blue-300/30 py-2 pl-5">
            <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
              ADMINISTRATIVE MODULE
            </p>

            <p className="mt-2 font-mono text-xs text-blue-300">
              CONTROL ROOM / 001
            </p>

            <p className="mt-2 font-mono text-[9px] tracking-wider text-emerald-400">
              INTERFACE OPERATIONAL
            </p>
          </div>
        </div>

           <div className="relative flex flex-wrap justify-between gap-3 border-t border-white/10 px-6 py-4 font-mono text-[9px] tracking-[0.15em] text-slate-500 md:px-8">
             <span>OPPORTUNITY ENGINE © 2026</span>
             <span>DISCOVER / BUILD / CONNECT / ACCELERATE / SHOWCASE</span>
           </div>
        </footer>
      </div>
    </main>
  );
}
