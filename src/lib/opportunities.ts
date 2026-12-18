// Central registry of supported opportunity categories.
export const OPPORTUNITY_CATEGORIES = [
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
  "Webinar",
  "Seminar",
  "Bootcamp",
  "Hackathon",
  "Certification",
  "Mentorship",
  "Fellowship",
  "Research Opportunity",
  "Career Fair",
  "Information Session",
  "Panel Discussion",
  "Community Event",
  "Volunteer Opportunity",
  "Other",
  "Unclassified",
] as const;

// Derive the category type from the centralized registry.
export type OpportunityCategory =
  (typeof OPPORTUNITY_CATEGORIES)[number];

// ==================== Discovery Metadata ====================

// Records the origin and initial discovery of an opportunity.
export interface OpportunityDiscovery {
  discoveryMethod: DiscoveryMethod;
  discoveredAt: string | null;
  discoverySource: string;
  discoveryNotes: string;
}

// Creates default discovery metadata for records
// whose original discovery information is unknown.
export function createDefaultDiscovery(): OpportunityDiscovery {
  return {
    discoveryMethod: "Unknown",
    discoveredAt: null,
    discoverySource: "",
    discoveryNotes: "",
  };
}

// ==================== Discovery Methods ====================

// Centralized registry of supported opportunity discovery methods.
export const DISCOVERY_METHODS = [
  "Manual Entry",
  "Spreadsheet Import",
  "Scout Discovery",
  "Community Submission",
  "Partner Submission",
  "Unknown",
] as const;

// Derive the discovery method type from the centralized registry.
export type DiscoveryMethod =
  (typeof DISCOVERY_METHODS)[number];

export type AttendanceFormat =
  | "Virtual"
  | "In Person"
  | "Hybrid";

export type OpportunityCost =
  | "Free"
  | "Paid"
  | "Varies"
  | "Unknown";

export type VerificationStatus =
  | "Unverified"
  | "Under Review"
  | "Verified"
  | "Expired"
  | "Archived";

export type NscsRelationship =
  | "National NSCS"
  | "Chapter"
  | "External"
  | "None";

export interface Opportunity {
  id: number;

  // Basic information
  name: string;
  organizer: string;
  description: string;
  category: OpportunityCategory;

  // Industry and skill development
  industries: string[];
  skills: string[];

  // Attendance and cost
  format: AttendanceFormat;
  virtualAttendance: boolean;
  cost: OpportunityCost;
  costDetails: string;

  // Eligibility
  eligibility: string;
  membershipRequired: boolean;

  // Important dates
  eventStartDate: string | null;
  eventEndDate: string | null;
  registrationDeadline: string | null;
  registrationRequirement?: "Required" | "Not Required" | "Unconfirmed";

  // Links
  informationUrl: string;
  registrationUrl: string;

  // NSCS relationship
  nscsRelationship: NscsRelationship;

  // Management and verification
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string | null;
  featured: boolean;

  // Records the origin and initial discovery of the opportunity.
  discovery?: OpportunityDiscovery;
}

// Demonstration records.
// These are test entries, NOT verified real opportunities.

export const opportunities: Opportunity[] = [
  {
    id: 1,
    name: "Industry Creative Workshops",
    organizer: "Demonstration Organizer",
    description:
      "Explore creative industry tools, techniques, and professional development experiences.",
    category: "Workshop",
    industries: ["Creative Technology", "Animation", "Game Development"],
    skills: ["Creative Tools", "Professional Development"],
    format: "Virtual",
    virtualAttendance: true,
    cost: "Unknown",
    costDetails: "Demonstration record. Actual cost not verified.",
    eligibility: "Demonstration eligibility information",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "External",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
  },
  {
    id: 2,
    name: "Game Development Challenges",
    organizer: "Demonstration Organizer",
    description:
      "Develop ideas, collaborate with other creators, and build portfolio experience.",
    category: "Competition",
    industries: ["Game Development", "Creative Technology"],
    skills: ["Collaboration", "Game Design", "Problem Solving"],
    format: "Hybrid",
    virtualAttendance: true,
    cost: "Unknown",
    costDetails: "Demonstration record. Actual cost not verified.",
    eligibility: "Demonstration eligibility information",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "External",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
  },
  {
    id: 3,
    name: "Professional Networking Events",
    organizer: "Demonstration Organizer",
    description:
      "Meet professionals, discover career paths, and build industry connections.",
    category: "Networking",
    industries: ["Multiple Industries"],
    skills: ["Networking", "Communication"],
    format: "Virtual",
    virtualAttendance: true,
    cost: "Unknown",
    costDetails: "Demonstration record. Actual cost not verified.",
    eligibility: "Demonstration eligibility information",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "External",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
  },
  {
    id: 4,
    name: "Creative Technology Conferences",
    organizer: "Demonstration Organizer",
    description:
      "Discover emerging technology, creative innovation, and industry trends.",
    category: "Conference",
    industries: ["Creative Technology", "Technology"],
    skills: ["Industry Knowledge", "Networking"],
    format: "In Person",
    virtualAttendance: false,
    cost: "Unknown",
    costDetails: "Demonstration record. Actual cost not verified.",
    eligibility: "Demonstration eligibility information",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "External",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
  },
  {
    id: 5,
    name: "Career Skills Development",
    organizer: "Demonstration Organizer",
    description:
      "Build practical workplace skills and strengthen your professional toolkit.",
    category: "Professional Development",
    industries: ["Multiple Industries"],
    skills: ["Career Preparation", "Communication"],
    format: "Virtual",
    virtualAttendance: true,
    cost: "Unknown",
    costDetails: "Demonstration record. Actual cost not verified.",
    eligibility: "Demonstration eligibility information",
    membershipRequired: false,
    eventStartDate: null,
    eventEndDate: null,
    registrationDeadline: null,
    informationUrl: "",
    registrationUrl: "",
    nscsRelationship: "External",
    verificationStatus: "Unverified",
    lastVerifiedAt: null,
    featured: false,
  },
];

// OPPORTUNITY MANAGEMENT FUNCTIONS

// Retrieve all opportunities
export function getAllOpportunities(): Opportunity[] {
  return opportunities;
}

// Find an opportunity by ID
export function getOpportunityById(
  id: number
): Opportunity | undefined {
  return opportunities.find(
    (opportunity) => opportunity.id === id
  );
}

// Filter opportunities by category
export function getOpportunitiesByCategory(
  category: OpportunityCategory
): Opportunity[] {
  return opportunities.filter(
    (opportunity) => opportunity.category === category
  );
}

// Retrieve verified opportunities
export function getVerifiedOpportunities(): Opportunity[] {
  return opportunities.filter(
    (opportunity) =>
      opportunity.verificationStatus === "Verified"
  );
}

// Retrieve featured opportunities
export function getFeaturedOpportunities(): Opportunity[] {
  return opportunities.filter(
    (opportunity) => opportunity.featured
  );
}

// Retrieve opportunities requiring review
export function getOpportunitiesNeedingReview(): Opportunity[] {
  return opportunities.filter(
    (opportunity) =>
      opportunity.verificationStatus === "Unverified" ||
      opportunity.verificationStatus === "Under Review"
  );
}
