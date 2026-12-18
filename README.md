# Opportunity Engine (OE)

### Turn Potential into Momentum. 

Opportunity Engine is a professional development platform designed to help students, emerging professionals, and independent creators discover opportunities, develop practical skills, establish meaningful connections, collaborate on projects, and showcase their accomplishments.

## Mission

Make professional development more accessible by connecting individuals with credible, relevant, and actionable opportunities, regardless of geographic location or financial limitations.

Opportunity Engine prioritizes virtual, free, and affordable opportunities, particularly for students and individuals who cannot easily attend in-person events.

## Core Pillars

| Pillar | Purpose |
|---|---|
| IGNITION | Discover professional and educational opportunities. |
| BUILD | Develop practical skills through learning resources and projects. |
| CONNECT | Establish professional connections and find collaborators. |
| ACCELERATE | Participate in industry events and professional development activities. |
| SHOWCASE | Present projects, accomplishments, and creative work. |

## Current Features

- Opportunity Radar with search and filtering.
- Events directory with calendar and timeline views.
- Individual opportunity detail pages.
- Administrator opportunity management interface.
- Opportunity verification and status tracking.
- Verification history.
- Featured opportunity management.
- Browser-based data persistence.
- Responsive desktop and mobile navigation.
- Public access restrictions for unfinished features.

## Development Status

Opportunity Engine is currently in active development.

| Section | Status |
|---|---|
| Home | Implemented |
| Info | Implemented |
| Radar | Implemented |
| Events | Implemented |
| Administration | In Development |
| Build | Reserved |
| Connect | Reserved |
| Showcase | Reserved |

Implemented sections remain subject to continued development, testing, and refinement.

## Opportunity Intelligence

A planned AI-assisted subsystem designed to streamline opportunity discovery, verification, and monitoring.

### Scout

Researches publicly available opportunities and gathers potential leads for administrator review.

### Registrar

Assists with verifying opportunity information, including official sources, registration requirements, eligibility, attendance formats, costs, and important dates.

### Sentinel

Monitors published opportunities for changes, cancellations, expired deadlines, and outdated information.

All AI-discovered opportunities will require administrator approval before public publication.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Turbopack
- ESLint
- Node.js
- Git and GitHub

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

### Run Linting

```bash
npm run lint
```

## Project Structure

```text
opportunityengine/
├── public/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── build/
│   │   ├── connect/
│   │   ├── events/
│   │   ├── radar/
│   │   │   └── [id]/
│   │   ├── showcase/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── OpportunityProvider.tsx
│   └── lib/
│       └── opportunities.ts
├── AGENTS.md
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Development Roadmap

- [x] OE-001: Project baseline and repository initialization
- [x] OE-002: Public access restrictions
- [ ] OE-003: Opportunity data architecture
- [ ] OE-004: Persistent database integration
- [ ] OE-005: Administrator authentication
- [ ] OE-006: Master Tracker spreadsheet import
- [ ] OE-007: Opportunity inventory management
- [ ] OE-008: Administrator vetting queue
- [ ] OE-009: Approved opportunity publication
- [ ] OE-010: Opportunity Intelligence / Scout
- [ ] OE-011: Opportunity Intelligence / Registrar
- [ ] OE-012: Opportunity Intelligence / Sentinel

## Development Principles

- Accessibility and affordability.
- Credible information and official sources.
- Human oversight of AI-assisted operations.
- Secure and responsible data management.
- Modular and maintainable architecture.
- Incremental development and regression testing.
- Transparent opportunity verification.

## Deployment Notice

Opportunity Engine is currently a development-stage application. Administrator authentication, persistent server-side storage, and server-side data protection must be implemented before public deployment.

---

**OPPORTUNITY ENGINE**

*Discover. Develop. Connect. Accelerate. Showcase.*

*Turn Potential into Momentum.*