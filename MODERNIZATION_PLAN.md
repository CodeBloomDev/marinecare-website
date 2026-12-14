# MarineCare Consultants Bangladesh — Website Modernization Master Plan

## 1. Executive Summary & Purpose

**Marinecare Consultants Bangladesh Ltd.** (founded 2012, based in Chattogram, Bangladesh) is an independent specialist in marine surveying, casualty investigation, risk assessment, hull & machinery, cargo loss prevention, P&I representation, and port security consultancy (RSO).

The current legacy site (`marinecare-bd.com`) runs on an outdated Drupal architecture with fixed layouts, low mobile responsiveness, and dated visual styling. This modernization plan transitions MarineCare into an executive-grade, mobile-first, high-credibility digital platform comparable to global maritime leaders like **Columbia Group** and **BMT**, while retaining the practical consulting clarity found in top corporate templates and regional specialists like **Swift Logistics** and **DP Marine**.

---

## 2. Competitive & Reference Benchmarking Synthesis

| Reference Platform                             | Notable Strengths & Patterns                                                                                          | Translation to Modern MarineCare                                                                                                               |
| :--------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| **Columbia Group** (`columbiagroup.org`)       | Executive maritime gravitas, dark navy tones, bold human-centric taglines, strong ESG/leadership focus.               | Hero tone: _"Trusted Maritime Intelligence Across the Bay of Bengal & Global Waters."_ Sophisticated dark corporate theme with crisp contrast. |
| **BMT Maritime** (`bmt.org`)                   | Comprehensive service taxonomy, structured capability matrices, evidence-based technical authority.                   | 8 clear service pillars with structured sub-items, investigation procedures, and survey scopes.                                                |
| **DP Marine Bangladesh** (`dpmarine.org`)      | Authority via accreditation (IIMS, AVI, IMCA, ISO standards), highlighted surveyor credentials.                       | Prominent surveyor qualification badges (Master Mariner UK, NAMS-CMS USA, IIMS, LISCR, IRS).                                                   |
| **Swift Logistics** (`swift-bd.com`)           | Clear Bangladesh shipping & port focus (Chattogram, Mongla, Payra, ICDs), direct 24/7 dispatch CTAs.                  | Dedicated 24/7 emergency casualty response helpline banner with one-tap dialing and WhatsApp quick-link.                                       |
| **Consulting Templates** (Basic, Retro, Ninja) | Quick-service summary cards right below hero, "Why Choose Us" stat counters, client logo grids, multi-column footers. | High-utility card layouts, 4-stat proof bar (35+ years combined experience, 24/7 dispatch, RSO/ISPS approved, global P&I trusted).             |

---

## 3. Information Architecture & Sitemap

```
MarineCare Platform
├── 1. Home Page (/)
│   ├── Top Utility Bar (24/7 Casualty Hotline, Chattogram HQ, Email, Emergency WhatsApp)
│   ├── Main Navigation (Services, About & Surveyors, Accreditations, Equipment, Clientele, Contact)
│   ├── Hero Section with Dynamic Maritime Backdrop & Fast Action CTAs
│   ├── Quick Assurance Bar (IIMS, NAMS-CMS, LISCR, IRS, CPA/MPA Approved RSO)
│   ├── Core Capabilities Grid (8 Pillars)
│   ├── Principal Surveyors Spotlight (Capt. Zillur Bhuiyan, Capt. Fasihur Rahman, Engr. M. Elias)
│   ├── Technical Equipment & Precision Tooling Showcase (Cygnus Ultrasonic, Hydrometers)
│   ├── Global P&I & H&M Clientele Logo Wall
│   └── 24/7 Immediate Port Dispatch Callout
│
├── 2. About Us & Leadership (/about)
│   ├── Company History, Mission & Code of Ethics
│   ├── Complete Principal Surveyors Profiles & CV Highlights
│   └── Geographical Reach: Chattogram (Chittagong) Port, Mongla, Payra, Matarbari, Dhaka ICDs
│
├── 3. Services Directory (/services)
│   ├── Casualty Investigation (Collisions, Groundings, Pollution, Machinery Breakdown)
│   ├── Risk Assessment & Condition Surveys (JH 2006/010, P&I Pre-Entry, Warranty)
│   ├── Cargo Surveys & Loss Control (Draft, Ullage, Tally, Container, Bulk, Liquid)
│   ├── Marine Operations (On/Off Hire, Bunkering, Towage Approval, Pre-Demolition)
│   ├── Flag State Inspection (Liberia LISCR Safety & ISM/ISPS Audits)
│   ├── Maritime Registry (St. Kitts & Nevis Registrar Representative)
│   ├── Classification Society Representation (IRS Florida USA)
│   └── ISPS Port Facility Security Consultancy (RSO for CPA, MPA & Private ICDs)
│
├── 4. Technical Equipment & Facilities (/equipment)
│   └── Cygnus Hatchsure Ultrasonic Leak Detector, certified hydrometers, calibrated thermometers
│
├── 5. Clientele & Accreditations (/clientele)
│   └── P&I Clubs, H&M Underwriters, Global Shipowners, Charterers & Law Firms
│
├── 6. Standard Terms & Conditions (/terms)
│   └── Professional engagement boundaries, liability terms, standard surveyor contracts
│
└── 7. Contact & 24/7 Dispatch Hub (/contact)
    ├── Emergency casualty hotline numbers
    ├── Inquiry & Instruction Booking Form (Cargo, Hull, or Port Survey)
    └── Interactive Location Map (Faruk Chamber, Sk. Mujib Road, Agrabad Commercial Area)
```

---

## 4. Visual Design System

### 4.1 Color Palette

- **Deep Marine Abyssal Navy (`#0A192F` / `#0F172A`)**: Primary background & brand base, conveying maritime authority, safety, and institutional trust.
- **Oceanic Slate Blue (`#1E293B` / `#334155`)**: Secondary surface color for cards, panels, and table headers.
- **Electric Cyan / Seafoam Teal (`#06B6D4` / `#14B8A6`)**: Interactive accents, badge highlights, active tab states, and callout icons.
- **Maritime Signal Orange (`#F97316`)**: Reserved strictly for Emergency 24/7 Casualty Response buttons and priority status alerts.
- **Pure Polar White (`#FFFFFF`) & Slate Gray (`#94A3B8`)**: High-contrast, WCAG AA compliant typography for effortless reading under direct daylight and mobile viewports.

### 4.2 Typography

- **Primary Headings & Display**: `Inter` / `Geist Sans` (Bold, tight tracking `-0.02em`, sharp hierarchy).
- **Body & Technical Specs**: `Inter` (16px base, 1.6 line height for legal and technical survey descriptions).
- **Numbers & Coordinates**: `Geist Mono` for vessel dimensions, cargo metrics, timestamps, and GPS coordinates.

### 4.3 Component Patterns

- **Quick-Access Emergency Bar**: Pinned or floating bar with direct click-to-call links for both Principal Surveyors.
- **Surveyor Credential Cards**: Verified badge chips (Master Mariner, DipMS, NAMS-CMS) with expandable CV details.
- **Service Modal / Deep-Dive Accordions**: Clean progressive disclosure preventing cognitive overload while retaining technical depth.
- **Client Trust Badges**: Monochrome-to-color logo wall highlighting major P&I clubs (British Marine, West of England, North of England, Lloyds).

---

## 5. Technical Architecture & Next.js Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 + PostCSS with custom maritime design tokens
- **Data Source**: Static JSON content inventory (`.local-reference/content_inventory/marinecare_data.json`) allowing easy future integration with headless CMS or dynamic APIs without refactoring frontend code.
- **Performance & SEO Target**:
  - 100/100 Lighthouse performance score via static rendering (`output: 'export'` or SSG).
  - OpenGraph cards tailored for maritime brokers, underwriters, and port agents.
  - JSON-LD Schema markup for `ProfessionalService` and `MarineSurveyor` geolocated to Chattogram Port, Bangladesh.

---

## 6. Implementation Roadmap (Phases)

1. **Phase 1: Resource Gathering & Scraped Archive (Completed)**
   - All legacy HTML pages, text, contacts, services, equipment, and clientele preserved under `.local-reference/scraped/marinecare_bd/`.
   - Inspiration benchmark metrics archived under `.local-reference/scraped/benchmarks/`.
   - Structured JSON content model authored in `.local-reference/content_inventory/marinecare_data.json`.
2. **Phase 2: Modern UI Component System (Next Step)**
   - Header with emergency dispatch hotline.
   - Hero banner with high-impact maritime visual and primary call-to-actions.
   - Service cards with expandable details.
   - Surveyor bio cards with verified credential badges.
   - Equipment and clientele showcase modules.
3. **Phase 3: Page Layouts & Routing**
   - Full dedicated pages for `/about`, `/services`, `/equipment`, `/clientele`, `/contact`.
4. **Phase 4: Audit & Release Verification**
   - Mobile responsive testing (320px to 4K).
   - SEO and structured data verification.
   - Git commit & release packaging.
