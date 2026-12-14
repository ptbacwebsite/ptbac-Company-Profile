import type { PrincipalId } from './companyProfile';

export const UI_COPY = {
  nav: {
    about: 'About',
    services: 'Services',
    equipment: 'Product',
    principals: 'Principals',
    experience: 'Experience',
    contactSales: 'Contact Sales',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    themeLabel: 'Interface Theme',
    mega: {
      exploreTitle: 'Explore PT Bumi Arta Cemerlang',
      background: 'Corporate Background',
      visionMission: 'Vision & Mission Statement',
      hq: 'BSD City Head Office',
      industriesTitle: 'Industries & Customers',
      docsTitle: 'Documents & Heritage',
      docsSummary: 'Incorporated June 2022 · Carrying forward 15+ years experience in marine & subsea transfer.',
      profilePdf: 'Company Profile 2026 (PDF)',
      coreCapTitle: 'Core Capabilities',
      opScopeTitle: 'Operational Scope',
      opScopes: [
        'Breakaway load & surge sizing advisory',
        'Hydrostatic testing & seal refurbishment',
        'Jetty, SPM & STS commissioning supervision',
        'Subsea clamp & flange intervention support',
      ],
      engDeskTitle: 'Engineering Desk',
      reqConsult: 'Request Technical Consultation',
      schedRefurb: 'Schedule Refurbishment Review',
      shopPrincipalTitle: 'Browse by Principal',
      allEquipment: 'All Products',
      openDossierTitle: 'Open Product Dossier',
      byFluidTitle: 'By Fluid & Application',
      fluidCrude: 'Crude Oil & Heavy Products',
      fluidLpg: 'Refined Products & LPG',
      fluidSubsea: 'Subsea Pipeline Repair',
      fluidQcdc: 'ROV Subsea Hot Stab',
      authOemsTitle: 'Authorized OEM Manufacturers',
      officialSitesTitle: 'Official Manufacturer Websites',
      officialSiteSuffix: 'Official Site',
      expScopeTitle: 'Verified Project History',
      expSpanTitle: 'Operational Footprint',
      expSpanBody:
        'Documented supply, refurbishment, and field support engagements across Indonesian refineries, fuel terminals, aviation depots, and offshore fields.',
      expViewAll: 'Explore All Client Records',
      expPertamina: 'Pertamina Group',
      expUpstream: 'Upstream & Petrochemical Clients',
    },
  },
  hero: {
    kicker: 'Marine & Subsea Fluid Transfer Specialist · Indonesia',
    headline: 'Engineered safety for marine, subsea, and fluid transfer.',
    subtitle:
      'Supplying certified Marine & Industrial Breakaway Couplings, Subsea Pipe Connectors, and Subsea Hot Stab couplings for Ship-to-Shore and offshore hydrocarbon operations—backed by technical advisory, refurbishments, and installation supervision.',
    ctaExplore: 'Explore Equipment',
    ctaPdf: 'Company Profile 2026 (PDF)',
    sectors: ['Refineries', 'Oil Companies', 'Fuel Terminals', 'Ship-to-Ship & Offshore Terminals'],
  },
  about: {
    kicker: 'Corporate Background',
    heading: 'Proven technology for marine and subsea application.',
    backgroundParagraphs: [
      'PT Bumi Arta Cemerlang was incorporated in June 2022 as a dedicated company carrying forward more than 15 years of experience in providing marine and subsea engineering products and services.',
      'Our core business spans marine and industrial breakaway couplings, subsea pipeline connectors, and ship-to-shore oil and liquefied gas transfer equipment.',
      'We provide technical advice, product supply, refurbishments, and installation supervision to our customers, including refineries, oil companies, and fuel terminals.',
    ],
    incorporatedLabel: 'Incorporated',
    incorporatedValue: 'June 2022',
    heritageLabel: 'Industry Heritage',
    heritageValue: '15+ years',
    hqLabel: 'Headquarters',
    visionTitle: 'Our Vision',
    visionText:
      'To be one of the most trusted providers of timely, highly efficient, and top-quality products and services.',
    missionTitle: 'Our Mission',
    missionText:
      'To deliver safety equipment for Fuel and Off-Shore Terminals in order to support clean and safe environment for better future.',
  },
  services: {
    heading: 'Our Services',
    items: [
      {
        number: '01',
        title: 'Product Supply',
        description:
          'Supply of certified breakaway couplings, subsea pipeline connectors, and ROV hot stab connectors.',
        deliverables: [
          'Marine & industrial breakaway couplings',
          'Subsea connectors, hot tap clamps & specialty flanges',
          'Full material traceability & factory test certificates',
          'Hot stab for subsea intervention',
        ],
      },
      {
        number: '02',
        title: 'Technical Advice',
        description: 'Engineering consultation tailored to hose system.',
        deliverables: [
          'Fluid compatibility & valve mechanism selection',
          'Breakaway load & surge-protection engineering',
          'Terminal jetty & SPM hose-string review',
        ],
      },
      {
        number: '03',
        title: 'Refurbishments',
        description:
          'External body recondition, seals, break-studs and springs renewal, pressure testing, and factory acceptance test.',
        deliverables: [
          'Post-activation reset & stud replacement',
          'Elastomer seal & internal valve overhaul',
          'Hydrostatic testing & recertification documentation',
        ],
      },
      {
        number: '04',
        title: 'Installation Supervision',
        description:
          'On-site technical supervision during hose-string assembly, offshore tie-ins, loading arm integration, and terminal commissioning.',
        deliverables: [
          'Pre-installation torque & alignment verification',
          'Jetty, SBM, and STS transfer commissioning support',
          'Operator safety briefing & maintenance handover',
        ],
      },
    ],
  },
  gallery: {
    kicker: 'Product Portfolio',
    heading: 'Marine breakaway couplings, subsea pipeline hardware, and ROV hot stabs.',
    showingPrefix: 'Showing',
    showingMiddle: 'of',
    showingSuffix: 'products',
    allLabel: 'All Equipment',
    searchPlaceholder: 'Search equipment or fluid...',
    searchAria: 'Search equipment by name, principal, or fluid',
    clearSearch: 'Clear search query',
    emptyTitle: 'No matching equipment found',
    emptyBody: 'Try clearing your search term or switching back to all principal manufacturers.',
    resetFilters: 'Reset Filters',
    cardCta: 'Technical Dossier',
  },
  modal: {
    closeAria: 'Close technical dossier',
    overviewHeading: 'Engineering Overview',
    operatingEnv: 'Operating Environment:',
    techProfileHeading: 'Product Highlights',
    advantagesHeading: 'Key Advantages & Benefits',
    manufacturerSite: 'Manufacturer Website',
    requestQuote: 'Request Technical Quote',
  },
  principals: {
    kicker: 'Authorized Technology Principals',
    heading: 'Global OEM partnerships backing Indonesian energy infrastructure.',
    viewEquipment: (name: string) => `View ${name} Equipment`,
    officialSite: 'Official Site',
    items: {
      'gall-thomson': {
        tagline: 'Proven technology',
        specialty: 'Anti-Pollution Marine Breakaway & Camlock Couplings',
        description:
          'Global benchmark in Anti-Pollution and Safety Marine Breakaway Couplings engineered to minimize product spill and protect offshore loading hoses during extreme tensile overload or pressure surge.',
      },
      klaw: {
        tagline: 'Trelleborg Fluid Handling Solutions',
        specialty: 'Industrial Breakaway, Emergency Release & Dry Break Couplings',
        description:
          'Precision-engineered emergency release and industrial breakaway couplings safeguarding road/rail loading gantries, cryogenic LNG/LPG transfer arms, and hazardous chemical transfer operations.',
      },
      titan: {
        tagline: 'Subsea Pipeline Hardware',
        specialty: 'Leak Repair Clamps, Specialty Flanges, Connectors & Piggable Wyes',
        description:
          'Rapid-deployment subsea pipeline intervention hardware designed for structural leak containment, angular tie-in alignment, diverless mechanical joining, and piggable pipeline branching.',
      },
      secc: {
        tagline: 'Live Pressure Intervention',
        specialty: 'Subsea ROV Hot Stab Probes & Receptacles',
        description:
          'High-integrity pressure-balanced subsea hot stab probes and receptacles engineered for non-spill ROV fluid injection and underwater hydraulic actuation.',
      },
    } satisfies Record<PrincipalId, { tagline: string; specialty: string; description: string }>,
  },
  contact: {
    kicker: 'Sales & Technical Desk',
    heading: 'Discuss specifications, supply, or refurbishment.',
    subtitle:
      'Reach our engineering sales team by email for breakaway load sizing, fluid transfer equipment sourcing, refurbishment schedules, or terminal installation supervision.',
    headOffice: 'Head Office',
    directEmail: 'Direct Email',
    copyEmail: 'Copy Email',
    copiedEmail: 'Copied',
    sendEmail: 'Send Email',
    brochure: 'Corporate Brochure',
    downloadPdf: 'Download BAC Profile 2026 (PDF)',
  },
  experience: {
    kicker: 'Track Record & Client Experience',
    heading: 'Proven work across Indonesian refineries, terminals, and offshore fields.',
    subtitle:
      'A documented history of supply, refurbishment, and field support across Pertamina entities, upstream oil & gas operators, and petrochemical facilities.',
    filters: {
      all: 'All Clients',
      pertamina: 'Pertamina Group',
      upstream: 'Upstream & Petrochemical',
    },
    groups: {
      pertamina: 'Refining, Fuel & Upstream',
      'upstream-petrochem': 'Upstream & Petrochemical',
    },
    siteCountLabel: (count: number) => (count === 1 ? '1 site' : `${count} sites`),
    recentLabel: 'Recent',
    showMoreSites: (remaining: number) => `Show ${remaining} more locations`,
    showLessSites: 'Show fewer locations',
  },
  footer: {
    rights: 'All rights reserved.',
    tagline: 'Marine Breakaway Couplings · Subsea Pipe Connectors · ROV Hot Stab',
  },
  splash: {
    tagline: 'Marine, Subsea & Fluid Transfer Engineering',
    skipHint: 'Click or press Esc to skip',
  },
} as const;
