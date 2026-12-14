export type PrincipalId = 'gall-thomson' | 'klaw' | 'titan' | 'secc';

export type ApplicationCategory =
  | 'Marine Breakaway'
  | 'Industrial & Dry Break'
  | 'Subsea Pipeline & Repair'
  | 'ROV Hot Stab';

export type SchematicVariant =
  | 'petal-coupling'
  | 'flip-flap'
  | 'camlock'
  | 'industrial-breakaway'
  | 'emergency-release'
  | 'dry-break'
  | 'leak-clamp'
  | 'swivel-flange'
  | 'misalignment-flange'
  | 'mechanical-connector'
  | 'piggable-wye'
  | 'qcdc'
  | 'weak-link'
  | 'hot-stab';

export interface PrincipalPartner {
  id: PrincipalId;
  name: string;
  tagline: string;
  specialty: string;
  description: string;
  websiteUrl: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface EquipmentItem {
  id: string;
  code: string;
  name: string;
  principalId: PrincipalId;
  principalName: string;
  applicationCategory: ApplicationCategory;
  mediaSuitability: string;
  operatingEnvironment: string;
  schematic: SchematicVariant;
  imageUrl: string;
  imageStyle: 'cover' | 'contain-light' | 'contain-dark';
  summary: string;
  specifications: {
    label: string;
    value: string;
  }[];
  highlights: string[];
}

export type ClientSectorGroup = 'pertamina' | 'upstream-petrochem';

export interface ClientSiteEntry {
  site: string;
  years: number[];
  deliveries: number;
}

export interface ClientExperienceRecord {
  id: string;
  customer: string;
  entitiesSummary?: string;
  group: ClientSectorGroup;
  yearSpan: string | 'recent';
  totalDeliveries: number;
  sites: ClientSiteEntry[];
}

export const COMPANY_INFO = {
  name: 'PT Bumi Arta Cemerlang',
  shortName: 'Bumi Arta Cemerlang',
  incorporated: 'June 2022',
  experience: '15+ Years',
  email: 'sales@bumiarta.co.id',
  profilePdfUrl: '/assets/aistudio/PT_Bumi_Arta_Cemerlang___Company_Profile_5050ab30.pdf',
  legacyPdfUrl: '/assets/aistudio/BAC_Profile.pdf_c31ce5f4.pdf',
  address: {
    building: 'Roseville Soho & Suites BSD',
    street: 'Sunburst CBD Lot 1.8, 10th Floor Unit 11',
    cityRegion: 'Serpong, Tangerang Selatan, Banten 15321',
    country: 'Indonesia',
  },
  background:
    'PT Bumi Arta Cemerlang was incorporated in June 2022 as a dedicated company carrying forward more than 15 years of experience in providing marine and subsea engineering products and services. Our core business spans marine and industrial breakaway couplings, subsea pipeline connectors, and ship-to-shore oil and liquefied gas transfer equipment.',
  vision:
    'To be one of the most trusted providers of timely, highly efficient, and top-quality products and services.',
  mission:
    'To deliver safety equipment for Fuel and Off-Shore Terminals in order to support clean and safe environment for better future.',
  customers: ['Refineries', 'Oil Companies', 'Fuel Terminals', 'Off-Shore & STS Operators'],
} as const;

export const CORE_SERVICES: ServicePillar[] = [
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
];

export const PRINCIPALS: PrincipalPartner[] = [
  {
    id: 'gall-thomson',
    name: 'Gall Thomson',
    tagline: 'Proven technology',
    specialty: 'Anti-Pollution Marine Breakaway & Camlock Couplings',
    description:
      'Global benchmark in Anti-Pollution and Safety Marine Breakaway Couplings engineered to minimize product spill and protect offshore loading hoses during extreme tensile overload or pressure surge.',
    websiteUrl: 'https://www.gallthomson.com/en',
  },
  {
    id: 'klaw',
    name: 'KLAW',
    tagline: 'Trelleborg Fluid Handling Solutions',
    specialty: 'Industrial Breakaway, Emergency Release & Dry Break Couplings',
    description:
      'Precision-engineered emergency release and industrial breakaway couplings safeguarding road/rail loading gantries, cryogenic LNG/LPG transfer arms, and hazardous chemical transfer operations.',
    websiteUrl:
      'https://www.trelleborg.com/en/marine-and-infrastructure/products-solutions-and-services/marine/gas-transfer/klaw',
  },
  {
    id: 'titan',
    name: 'Titan Subsea Innovations',
    tagline: 'Subsea Pipeline Hardware',
    specialty: 'Leak Repair Clamps, Specialty Flanges, Connectors & Piggable Wyes',
    description:
      'Rapid-deployment subsea pipeline intervention hardware designed for structural leak containment, angular tie-in alignment, diverless mechanical joining, and piggable pipeline branching.',
    websiteUrl: 'https://www.titansubseainnovations.com',
  },
  {
    id: 'secc',
    name: 'Secc Oil & Gas Ltd',
    tagline: 'Live Pressure Intervention',
    specialty: 'Subsea ROV Hot Stab Probes & Receptacles',
    description:
      'High-integrity pressure-balanced subsea hot stab probes and receptacles engineered for non-spill ROV fluid injection and underwater hydraulic actuation.',
    websiteUrl: 'https://secc-oilandgas.com',
  },
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'gt-petal',
    code: 'GT-MBC-PT',
    name: 'Marine Breakaway Coupling — Petal Type',
    principalId: 'gall-thomson',
    principalName: 'Gall Thomson',
    applicationCategory: 'Marine Breakaway',
    mediaSuitability: 'Crude Oil & Heavy Products',
    operatingEnvironment: 'Offshore SPM, CBM, F(P)SO-to-Tanker',
    schematic: 'petal-coupling',
    imageUrl: '/assets/products/gt-petal.jpg',
    imageStyle: 'contain-light',
    summary:
      'Anti-pollution safety marine breakaway coupling utilizing segmented petal valves engineered specifically for high-viscosity crude oil and heavy hydrocarbon transfer.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Provides an identified safe parting point in marine hose transfer systems, automatically shutting off product flow during tanker overload (breakout) or internal pressure surge incidents.',
      },
      {
        label: 'Applications',
        value:
          'Suitable for crude oil, heavy fuel oil, and high-viscosity products across floating hose strings (SPM CALM/SALM, FPSO/FSO), underbuoy strings, submarine hose strings, and subsea flexibles.',
      },
      {
        label: 'Size Range',
        value: 'Available in nominal bore sizes from 6" to 24"',
      },
      {
        label: 'Shut-off & Closure Options',
        value:
          'Available in Double Shut-off (valve closure on both upstream and downstream sides) or Single Shut-off (closure on one side). Closure: Offers Controlled closure (anti-line shock shutdown) or Instantaneous closure (immediate shut-off).',
      },
      {
        label: 'Activation Types',
        value:
          'Available as Standard (activates on linear overload or pressure surge) or Stabilised (activates only on linear overload).',
      },
      {
        label: 'Petal17 Features',
        value:
        '20% lighter than standard models, equipped with CNC precision Petals, dynamic sealing technology, optional locking Petals, lifting lugs, and Unit Status Indicators (USI).',
      }
    ],
    highlights: [
      'Zero Headloss: Features a fully clear, smooth, and uninterrupted bore, making it the only proven system delivering maximum flow efficiency without headloss.',
      'Proven Track Record: Nearly 40 years of field experience with over 2,000 MBCs in service worldwide and confirmed minimum product outflow across all 280 successful parting incidents.',
      'No Clogging & Protected Mechanisms: Internal mechanisms are fully sealed inside the sleeve bore, protecting them against wear, erosion, corrosion, seawater flushing, and clogging from non-flowing viscous products.',
      'Automatic & Self-Energised: Shut-off is powered directly by the kinetic energy of the flowing product, requiring no human operation or external power source.',
      'Lightweight & Compact: The MBC body is smaller than the diameter of adjacent hoses. Being the lightest in the industry, it reduces hose fatigue and minimizes buoyancy requirements.',
      'Low Maintenance & Re-usable: Minimal moving parts eliminate components that seize (no axles, shafts, or hubs), allowing 3 to 5 years of maintenance-free operation. The unit can be reinstated after a breakout.',
      'In-Line Pigging: The clear and unobstructed bore permits convenient internal line cleaning without removing the unit from the hose string.',
      
    ],
  },
  {
    id: 'gt-flip-flap',
    code: 'GT-MBC-FF',
    name: 'Marine Breakaway Coupling — Flip Flap Type',
    principalId: 'gall-thomson',
    principalName: 'Gall Thomson',
    applicationCategory: 'Marine Breakaway',
    mediaSuitability: 'Refined Products & Condensate',
    operatingEnvironment: 'Offshore SPM, CBM, F(P)SO-to-Tanker',
    schematic: 'flip-flap',
    imageUrl: '/assets/products/gt-flip-flap.jpg',
    imageStyle: 'contain-light',
    summary:
      'Anti-pollution marine breakaway coupling incorporating flip-flap valve for rapid, low-pressure-drop isolation of light refined fuels and condensate.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Provides a safe, automatic parting point in offshore hose transfer strings to shut off product flow and prevent oil spills during tanker breakout or extreme pressure surge incidents.',
      },
      {
        label: 'Applications',
        value:
          'Suitable for floating/submarine hose strings, single-point moorings, FPSO/FSO/FSU terminals, fuel and liquid gas (LPG) transfer, catenary hose strings, and subsea high-pressure flexibles.',
      },
      {
        label: 'Size Range',
        value: 'Available in nominal bore sizes ranging from 3" to 24".',
      },
      {
        label: 'Shut-off & Closure Options',
        value:
          'Offers Double Shut-Off (closure on both upstream and downstream sides) with options for Instantaneous or Controlled Closure (anti-line shock shutdown).',
      },
      {
        label: 'Activation Types',
        value:
          'Available as Standard (activates on linear overload or flow pressure surge) or Stabilised (activates only on linear overload).',
      },
    ],
    highlights: [
      'Unbeatable Reliability & Proven Track Record: Every unit deployed in past tanker breakouts or pressure surges has operated as intended without failure.',
      '100% Leak-Free Shut-Off: Guarantees total safety when transferring hazardous cargoes like refined petroleum, liquid gases, and hazardous chemicals.',
      'Minimum Headloss: Uses a specialized Flip-Flap valve arrangement that maintains a maximum open flow path to minimize flow obstruction.',
      'Automatic & Self-Energised: Requires no human intervention and no external power source. Shut-off is powered by the kinetic energy of the flowing product, supported by torsion and compression springs.',
      'Maintenance-Free & Long Lifespan: Operates without moving parts during normal service, allowing for a 3 to 5-year maintenance-free period and an overall design life of up to 20 years with recommended maintenance.',
      'Re-usable: After activation, the coupling can easily be re-instated and returned to active service.',
      'Corrosion & Load Resistant: Built with offshore-grade forgings and a high-grade titanium alloy breakstud assembly, designed to withstand ocean wave/wind motions, bending moments, and cyclic pumping loads.',
      'Compact, Lightweight & Easy to Install: Fits directly between standard hose joints without needing extra buoyancy aids or specialized installation engineers on site.',
    ],
  },
  {
    id: 'gt-camlock',
    code: 'GT-CAM-MC',
    name: 'Camlock Coupling',
    principalId: 'gall-thomson',
    principalName: 'Gall Thomson',
    applicationCategory: 'Marine Breakaway',
    mediaSuitability: 'All Fluids',
    operatingEnvironment: 'Manifold Connections & Coastal Terminals',
    schematic: 'camlock',
    imageUrl: '/assets/products/gt-camlock.jpg',
    imageStyle: 'contain-light',
    summary:
      'Quick Connect/Disconnect (QCDC) marine flange coupling delivering up to 50× faster hose-to-manifold connections across STD, R, PLUS, HD, and CAP configurations.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Delivers rapid, safe Quick Connect/Disconnect (QCDC) mechanical flange connections up to 50× faster than conventional bolting (~5 seconds per cam), eliminating loose gaskets and hand/pinch hazards.',
      },
      {
        label: 'Applications',
        value:
          'Proven across SPM, CBM, FSO/FPSO, Loading Arms, Dock Hoses, Tanker Manifolds, Trucks, Ship-to-Ship, and Pressure Testing at marine terminals, ports, refineries, and chemical plants, including cryogenic, submersible, and hydraulic operations.',
      },
      {
        label: 'Options',
        value:
          'Available in Camlock STD, Camlock R (ratchet push-button release), Camlock PLUS (spring-and-ball lock every 6°), Camlock HD (40 mm guard, guide plates, support struts, lifting lugs), and Camlock CAP (blind sealing) across Short Spool Piece (incl. Weld Neck), Studded, Slip-On, and Weld Neck fitments.',
      },
      {
        label: 'Sizes & Standards',
        value:
          'Standard sizes 2" to 24" (ASME Class 150) and 2" to 20" (Class 300); Short Spools 6" to 24" (Class 150) and 6" to 20" (Class 300). Compatible with ASME Class 150/300/600, DIN PN 10/16/25/40, JIS, dual-class, and reducer builds with BV, Lloyds, ABS, or DNV inspection.',
      },
      {
        label: 'Materials & Finish (WCC 1092A)',
        value:
          'ASTM A105 / BS EN 10025 S355-J2+N forged flanges, ASTM A106 tube, ASTM A27-N2 cast steel blocks, BS EN 10025 A2 cams, AISI 316 / 410S21 ratchet parts, Buna-N permanent face O-ring, 0.05 mm Electroless Nickel Plated faces, 30 mm (40 mm HD) solid steel Fender Bar, and Red Oxide + Black Bitumastic marine finish.',
      },
    ],
    highlights: [
      'Up to 50× Faster Hook-Up: Clockwise helical cam engagement takes ~5 seconds per cam using the supplied locking bar or wrench, cutting berth and tanker turnaround time.',
      'Impossible to Loosen Under Pressure: Helical cam wedging and full area contact lock positively onto the mating flange during active pumping without backing off.',
      'Positive Vibration Locking (Camlock R & PLUS): Camlock R adds a shrouded push-button release and relocated double O-ring with no external screws; Camlock PLUS locks positively every 6° under severe vibration.',
      'Heavy-Duty Guarding & Handling (Camlock HD): Integrates a 40 mm solid steel Cam Guard with support struts, connection guide plates, and lifting lugs on Short Spool Pieces.',
      'Permanent Face O-Ring Seal: Replaces manual sheet gaskets and alignment bolts while preventing pinch injuries, with Camlock CAP options for blind pressure testing or storage.',
      '25+ Years Field-Proven Durability: Manufactured to Spec WCC 1092A with Electroless Nickel Plated mating faces for harsh marine and chemical environments.',
    ],
  },
  {
    id: 'klaw-industrial',
    code: 'KL-IBC-01',
    name: 'Industrial Breakaway Couplings',
    principalId: 'klaw',
    principalName: 'KLAW (Trelleborg)',
    applicationCategory: 'Industrial & Dry Break',
    mediaSuitability: 'Liquid Fuels, Chemicals & Industrial Fluids',
    operatingEnvironment: 'Road Tankers, Rail Gantries & Plant Loading Racks',
    schematic: 'industrial-breakaway',
    imageUrl: '/assets/products/klaw-industrial.jpg',
    imageStyle: 'contain-light',
    summary:
      'Flowbreak passive Industrial Breakaway Coupling providing 100% instantaneous double shut-off during road tanker drive-aways, railcar shunts, or fixed-point overload.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Protects loading arms, hoses (with at least one fixed/rigid side), and plant mountings during tanker drive-aways, railcar shifts/shunts, ship-to-shore overload, or pressure surges beyond calibrated Breakstud limits via 100% instantaneous dual shut-off.',
      },
      {
        label: 'Applications',
        value:
          'Widely deployed on road tanker loading racks, railcar gantries, ship-to-shore transfer lines, marine terminals (High Performance range), and chemical plant manifolds.',
      },
      {
        label: 'Size Range & High Performance',
        value:
          'Standard Flowbreak range from 1" to 12"; High Performance Flowbreak range from 4" to 10" (DN100–DN250) engineered for ship terminals—boosting 10" flow from ~600 m³/h to 1,000 m³/h and cutting transfer times by up to 50%.',
      },
      {
        label: 'Connections & Materials',
        value:
          'Threaded, Flanged, or Weld End connections constructed in Carbon Steel, Stainless Steel, Duplex, Super Duplex, Hastelloy, Alloy 20, or Aluminium.',
      },
      {
        label: 'Typical Media',
        value:
          'Suitable for 99% of all liquids and gases, including LPG, chemicals, ethanol, propane, hydrochloric acids, chlorine, diesel, fuel oil, ammonia, sulphuric acid, and jet fuel.',
      },
    ],
    highlights: [
      '100% Instantaneous Double Closure: Dual KLAW Flip-Flap valve discs snap through a controlled arc onto their seats before separation to seal both line ends with minimal spill.',
      'No Risk of Partial Break: Precision-calibrated Breakstuds ensure complete separation upon activation so valves cannot hang partially open.',
      'Minimum Headloss & Up to 50% Faster Transfer: High Performance Flowbreak (4"–10") minimizes pressure drop and halves bulk transfer times at ship and rail terminals.',
      'Trelleborg Easy Reset Facility: Built-in reset plugs allow rapid on-site servicing and breakstud replacement without unbolting the coupling from the line.',
      'ATEX Grounding & Proximity Switch: Fitted with ATEX continuity cabling where applicable, with optional Proximity Switch alarm signalling upon separation.',
      'Custom Calibrated Breaking Loads: Factory-calibrated Breakstud ratings match exact site hose/loading-arm tensile tolerances and line pressures.',
    ],
  },
  {
    id: 'klaw-erc',
    code: 'KL-ERC-02',
    name: 'Emergency Release Couplings',
    principalId: 'klaw',
    principalName: 'KLAW (Trelleborg)',
    applicationCategory: 'Industrial & Dry Break',
    mediaSuitability: 'LNG, LPG, Cryogenic & Marine Fuels',
    operatingEnvironment: 'Ship-to-Ship (STS) & Marine Loading Arms',
    schematic: 'emergency-release',
    imageUrl: '/assets/products/klaw-erc.jpg',
    imageStyle: 'contain-light',
    summary:
      'Emergency Release Coupling (ERC) utilizing a Collar Release mechanism and 100% Double Closure Flip-Flap valves with zero tensile stress on hoses or loading arms.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Provides controlled emergency disconnection with 100% Double Closure KLAW Flip-Flap valves across ambient and cryogenic (KLAW LNG) transfer lines, releasing without exerting tensile load on hoses, loading arms, couplings, or flanges.',
      },
      {
        label: 'Applications',
        value:
          'Proven assembly bridge for articulated marine loading arms, truck loading arms, hose assemblies, Ship-to-Ship (STS), Ship-to-Shore, ship jetties, and marine terminals.',
      },
      {
        label: 'Sizes & Pressure Ratings',
        value:
          '1" (DN25) to 12" (DN300) rated by size: 1"–3" (40 BAR), 4" (30 BAR), 5" (27 BAR), 6" (23 BAR), 8" (17 BAR), 10" (14 BAR), and 12" (10 BAR).',
      },
      {
        label: 'Actuation',
        value:
          'Available with Cable Release (cable shorter than hose), Hydraulic Release (central HPU operating 1 to 10 ERCs with automated options or Manual Override Hand Pump), Dual Release (Cable + Hydraulic), and Spring Retained ERC (4" and below, zero shearing parts).',
      },
      {
        label: 'Connections, Materials & Media',
        value:
          'Flanged, Threaded Male/Female (Tapered/Parallel), or Weld Prepared Ends in Stainless Steel, Carbon Steel, Aluminium, or Electroless Nickel (with optional Hose Saddle & Camlock); handles LPG, LNG, fuels, chemicals, petrochemicals, industrial gases, hydrocarbons, and crude oil.',
      },
    ],
    highlights: [
      'Zero Tensile Load Collar Release: Body seal retains product until Flip-Flap valves shut, then the collar detaches with zero pulling load transferred to hoses, loading arms, or flanges.',
      '100% Double Closure Instant Shut-Off: Dual Flip-Flap valves close immediately on both sides upon emergency release to prevent spills and flash vapor release.',
      'Vibration & Pressure Spike Resistant: Resists cyclic pumping vibration and pressure surges to prevent premature actuation or partial breaks.',
      'Multi-ERC HPU & Shear-Free Control: Central HPU controls 1 to 10 ERCs with Manual Hand Pump override or Dual Release; Spring Retained ≤4" units eliminate shear spares.',
      'Ambient & Cryogenic Proven (KLAW LNG): Engineered and field-proven for both ambient hydrocarbon loading and cryogenic LNG transfer assemblies.',
      'Minimum Headloss & Easy Retrofit: Machined low-loss bore integrates smoothly onto existing loading arms and piping, with optional Reset Facility and bump-ring fall-away protection.',
    ],
  },
  {
    id: 'klaw-dry-break',
    code: 'KL-DBC-03',
    name: 'Dry Break Couplings',
    principalId: 'klaw',
    principalName: 'KLAW (Trelleborg)',
    applicationCategory: 'Industrial & Dry Break',
    mediaSuitability: 'Petroleum, Chemicals & Liquefied Gases',
    operatingEnvironment: 'Refinery Manifold Bays & Vapour-Controlled Transfer',
    schematic: 'dry-break',
    imageUrl: '/assets/products/klaw-dry-break.jpg',
    imageStyle: 'contain-light',
    summary:
      'KLAW QS Dry Disconnect Coupling conforming to NATO STANAG 3756 for rapid, spill-free push-and-turn transfer across 1" to 6" lines.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Delivers clean, spill-free quick connection and disconnection of hazardous, volatile, and high-purity petroleum, chemical, and liquefied gas cargoes via a single-action Hose Coupling and Tank Adapter.',
      },
      {
        label: 'Applications',
        value:
          'Proven in Ship-to-Ship (STS), Ship-to-Shore, Ship-to-Rig, marine refuelling, road tanker and railcar bulk loading, terminals, IBCs, and pharmaceutical or petrochemical plants.',
      },
      {
        label: 'Sizes & Flow Capacities',
        value:
          '1" (DN25, Ø56mm, 200 L/min / 12 m³/h) up to 6" (DN150, Ø238mm, 4,000 L/min / 240 m³/h), plus intermediate reducer sizes (½", ¾", 1¼", 1½", 2½").',
      },
      {
        label: 'Pressure Ratings & Connections',
        value:
          'PN 10 – PN 25 working pressures: 1"–4" rated at 16 bar (Aluminium) or 25 bar (Stainless Steel); 6" rated at 10 bar (Aluminium) or 16 bar (Stainless Steel), with BSP/NPT threads or DIN/ANSI/TTMA flanges.',
      },
      {
        label: 'Compatibility, Materials & Seals',
        value:
          'Conforms to NATO STANAG 3756 (fully interchangeable with TODO, Avery Hardoll, and Mann-Tek); manufactured in Aluminium or Stainless Steel with FKM (Viton®), NBR (Nitrile), EPDM, Chemraz®, Kalrez®, or Isolast® seals.',
      },
    ],
    highlights: [
      'Spill-Free Dry Disconnect: Self-sealing poppet halves minimize trapped residual product at disconnect, protecting operators and plant environments.',
      'Single-Action Interlock & Safety Lock Pin: Integrated interlock prevents valve opening until locked; Safety Lock Pin (standard on 2", 3", 4" and 1¼"/1½" reducers; optional on 6") prevents accidental uncoupling.',
      'NATO STANAG 3756 Interchangeable: Directly interchangeable with TODO, Avery Hardoll, and Mann-Tek dry disconnect couplings across global terminals.',
      'Ergonomic Grip & Integrated Swivel: Choice of Twin Square Grip or Round Handle with a built-in swivel and protective bump ring reduces hose torque and operator effort.',
      'Selectivity Coding (5 to 21 Positions): Mechanical key/slot selectivity options prevent cross-contamination between incompatible chemical or fuel grades.',
      'Dust Cap Protection & Seal Range: Optional Composite, Aluminium, Stainless Steel, or Rubber Dust Caps/Plugs alongside broad chemical elastomer compatibility.',
    ],
  },
  {
    id: 'titan-leak-clamp',
    code: 'TS-LRC-01',
    name: 'Leak Repair Clamps',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Subsea Crude, Gas & Water Injection Lines',
    operatingEnvironment: 'Subsea Pipelines, Risers & Splash Zones',
    schematic: 'leak-clamp',
    imageUrl: '/assets/products/titan-leak-clamp.jpg',
    imageStyle: 'contain-light',
    summary:
      'Split-sleeve subsea Leak Repair Clamps offered in Full Structural and Non-Structural configurations for rapid diver or ROV pipeline containment.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Split-sleeve fitting engineered to encapsulate localized subsea or topside pipeline leaks rapidly without hot work or pipeline shutdown.',
      },
      {
        label: 'Applications',
        value:
          'Suited for subsea production pipelines, export trunks, offshore risers, and splash-zone piping via manual diver or Diverless (ROV) installation.',
      },
      {
        label: 'Structural Configurations',
        value:
          'Available in Full Structural (includes internal gripping mechanisms to reinforce pipeline structural integrity) and Non-Structural (no gripping mechanism, mechanically energized sealing only) plus Diverless options.',
      },
      {
        label: 'Installation & Corrosion Protection',
        value:
          'Equipped with integrated hydraulic cylinders and hinges to assist opening and closing during installation, alongside integrated Cathodic Protection.',
      },
      {
        label: 'Sealing Technology',
        value:
          'Mechanically energized sealing architecture utilizing Standard Viton® elastomer seals for long-term subsea containment.',
      },
    ],
    highlights: [
      'Hydraulic Cylinders & Hinged Sleeve: Integrated hydraulic cylinders and hinges assist clamp opening and closing around the pipe to slash diver and ROV installation time.',
      'Full Structural or Non-Structural Options: Select Full Structural designs with internal grips to reinforce damaged pipe integrity, or Non-Structural clamps for seal-only containment.',
      'Diver & Diverless Compatibility: Configurable for standard diver deployment or ROV-assisted Diverless deepwater interventions.',
      'Mechanically Energized Viton® Seals: Standard Viton® elastomer seals energize mechanically on closure for dependable containment without grout cure delays or hot work.',
      'Integrated Cathodic Protection: Built-in cathodic protection preserves long-term subsea metallurgical integrity across the repair sleeve and pipe.',
    ],
  },
  {
    id: 'titan-swivel-flange',
    code: 'TS-SRF-02',
    name: 'Swivel Ring Flange',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Subsea Hydrocarbon & Utility Pipelines',
    operatingEnvironment: 'Subsea Spool Tie-Ins & Riser Connections',
    schematic: 'swivel-flange',
    imageUrl: '/assets/products/titan-swivel-flange.jpg',
    imageStyle: 'contain-light',
    summary:
      'Two-piece ASME Section VIII Swivel Ring Flange providing 360° bolt-hole rotation and a removable retainer ring for effortless subsea spool tie-ins.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Adjusts for bolt-hole misalignment via smooth 360° rotational adjustment relative to the spool-piece, simplifying bolt insertion during subsea tie-ins.',
      },
      {
        label: 'Applications',
        value:
          'Deployed on subsea jumper spools, PLEM/PLET connections, riser bases, and offshore platform tie-in installations.',
      },
      {
        label: 'Design Code & Seal Faces',
        value:
          'Compliant design to ASME, Section VIII requirements, available with both Ring Type Joint (RTJ) and Raised Face (RF) seal faces.',
      },
      {
        label: 'Maintainability Feature',
        value:
          'Incorporates a Removable Retainer Ring feature permitting inspection and cleaning of the ring groove prior to offshore installation.',
      },
    ],
    highlights: [
      '360° Bolt-Hole Rotation: Rotates freely 360° relative to the pipe spool to align cleanly with mating flange holes for effortless bolt insertion.',
      'Removable Retainer Ring: Removable retainer design allows straightforward cleaning and inspection of the ring groove prior to subsea makeup.',
      'ASME Section VIII Compliant: Engineered to satisfy ASME Section VIII structural and pressure design requirements.',
      'RTJ & RF Seal Faces Available: Offered with Ring Type Joint (RTJ) or Raised Face (RF) sealing profiles to match project flange standards.',
      'Eliminates Spool Rotation Stress: Prevents locked-in torsional loads and cuts costly diving and crane-vessel standby hours.',
    ],
  },
  {
    id: 'titan-misalignment-flange',
    code: 'TS-MAF-03',
    name: 'Misalignment Flange',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Subsea Production & Export Lines',
    operatingEnvironment: 'Uneven Seabed Tie-Ins & PLEM Interfaces',
    schematic: 'misalignment-flange',
    imageUrl: '/assets/products/titan-misalignment-flange.jpg',
    imageStyle: 'contain-light',
    summary:
      'Ball-and-socket subsea Misalignment Flange providing +10° (20° included) angular adjustment and 360° bolt-hole rotation with repeatable metal-to-metal sealing.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Eases subsea makeup and eliminates stresses induced by forcing spool pieces to rotate or articulate across misaligned tie-in interfaces.',
      },
      {
        label: 'Applications',
        value:
          'Ideal for uneven seabed spool tie-ins, PLEM/PLET interfaces, riser foot connections, and subsea repair spool replacements.',
      },
      {
        label: 'Angular & Rotational Range',
        value:
          'Provides angular adjustment of +10° (20° included) paired with full 360° bolt-hole rotation for rapid mating hole alignment and bolt insertion.',
      },
      {
        label: 'Sealing & Verification',
        value:
          'Repeatable, integral metal-to-metal seal with an Annulus Test Port and seal test feature, available in both RTJ and RF seal faces.',
      },
    ],
    highlights: [
      '+10° (20° Included) Angular Adjustment: Compensates up to +10° radial offset (20° included) across uneven seabeds without inducing weld or spool stress.',
      '360° Bolt-Hole Rotation: Pairs angular articulation with 360° rotational alignment for fast, smooth bolt insertion underwater.',
      'Repeatable Integral Metal-to-Metal Seal: Maintains high-integrity metal-to-metal sealing performance across repeated makeup cycles.',
      'Annulus Test Port & Seal Verification: Built-in annulus test port allows external seal testing prior to pipeline commissioning.',
      'RTJ & RF Seal Face Flexibility: Supplied with Ring Type Joint (RTJ) or Raised Face (RF) sealing faces to match mating subsea equipment.',
    ],
  },
  {
    id: 'titan-mechanical-connector',
    code: 'TS-MEC-04',
    name: 'Mechanical Connector',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Oil, Gas & Multiphase Pipelines',
    operatingEnvironment: 'Subsea Pipe Joining & Emergency Spool Replacement',
    schematic: 'mechanical-connector',
    imageUrl: '/assets/products/titan-mechanical-connector.jpg',
    imageStyle: 'contain-light',
    summary:
      'Non-welded Mechanical Connector utilizing Reversible Collet Grips and Dual Barrier Viton® Seals for subsea pipeline repairs, reroutes, and abandonments.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Inserts a permanent, pressure-tight flanged tie-in point into an existing pipeline system without hyperbaric welding for repairs, reroutes, and abandonments.',
      },
      {
        label: 'Applications',
        value:
          'Engineered for subsea pipeline repairs, pipeline reroutes, abandonment tie-ins, and spool replacements, with Diverless options available.',
      },
      {
        label: 'Gripping & End Gap Adjustment',
        value:
          'Reversible Collet Grips paired with built-in End Gap Adjustment to accommodate axial pipe-cut tolerances on site.',
      },
      {
        label: 'Sealing & Test Verification',
        value:
          'Dual Barrier Viton® Seals with Independent Setting of Grips and Seals and an integrated Annulus Seal Test Feature.',
      },
    ],
    highlights: [
      'Independent Setting of Grips & Seals: Enables separate mechanical setting of pipe grips and elastomeric seals for controlled, reliable installation.',
      'Dual Barrier Viton® & Annulus Seal Test: Redundant Dual Barrier Viton® Seals paired with an Annulus Seal Test port verify pressure integrity before restart.',
      'Reversible Collet Grips: Heavy-duty reversible collets anchor securely onto bare pipe ends with optional Diverless ROV deployment.',
      'Built-In End Gap Adjustment: Absorbs field cut-length tolerances with minimum 6 inches or half of the pipeline diameter.',
      'Repair, Reroute & Abandonment Ready: Rapidly installs a structural flanged tie-in interface onto existing subsea or topside pipelines.',
    ],
  },
  {
    id: 'titan-piggable-wye',
    code: 'TS-PWY-05',
    name: 'Piggable Wye',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Crude, Gas & Multiphase Export Lines',
    operatingEnvironment: 'Subsea Manifold Branching & Tie-In Hubs',
    schematic: 'piggable-wye',
    imageUrl: '/assets/products/titan-piggable-wye.jpg',
    imageStyle: 'contain-light',
    summary:
      'Symmetric or asymmetric "Y"-shaped pipeline flow combiner with 15° centerline entry (30° included) enabling Conventional & Smart Pigs to traverse lateral subsea tie-ins.',
    specifications: [
      {
        label: 'Purpose',
        value:
          '"Y"-shaped pipeline fitting / flow combiner uniting two inlets into a single exhaust end so lateral subsea pipelines can tie into transmission trunks without interrupting pigging or cleaning.',
      },
      {
        label: 'Applications',
        value:
          'Subsea manifold branching, lateral field tie-backs, and transmission trunkline junctions requiring continuous pig passage.',
      },
      {
        label: 'Geometry & End Configurations',
        value:
          'Each inlet enters at 15° from centerline (30° included angle of entry between inlets); available in Symmetrical and Asymmetrical designs with WE × WE × WE or RTJ × RTJ × RTJ end configurations.',
      },
      {
        label: 'Pigging Support',
        value:
          'Readily accepts Conventional & Smart Pigs cleanly from either lateral inlet into the main exhaust trunk without snagging.',
      },
    ],
    highlights: [
      '15° Centerline Entry (30° Included Angle): Shallow convergence angle smoothly guides pipeline pigs from lateral inlets into the main exhaust trunk.',
      'Supports Conventional & Smart Pigs: Precision internal flow geometry allows both conventional cleaning pigs and smart inspection tools to pass uninterrupted.',
      'Symmetrical & Asymmetrical Designs: Engineered in balanced symmetrical or branch-to-trunk asymmetrical layouts to match field tie-in hydraulics.',
      'WE × WE × WE or RTJ × RTJ × RTJ Ends: Supplied with Weld Ends (WE) or Ring Type Joint flanged (RTJ) connections to integrate into welded or bolted subsea hubs.',
      'Simplified Lateral Tie-Backs: Eliminates dedicated subsea pig launchers/receivers on branch pipelines while preserving full mainline cleanability.',
    ],
  },
  {
    id: 'titan-integritee-tap',
    code: 'TS-ITT-06',
    name: 'IntegriTee™ Tap Fitting',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Subsea Oil, Gas & Multiphase Pipelines',
    operatingEnvironment: 'Shallow Water Hot Tap Tie-Ins (Diver Assisted)',
    schematic: 'mechanical-connector',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_6xf9mh6xf9mh6xf9_0f9f969a.jpeg',
    imageStyle: 'contain-light',
    summary:
      'Split mechanical hot tap fitting for shallow-water subsea pipelines enabling live pipeline tie-ins without shutdown or hyperbaric welding while adding permanent structural reinforcement.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Enables live subsea hot tap branch tie-ins on active pressurized pipelines without flow shutdown, depressurization, or underwater welding.',
      },
      {
        label: 'Applications',
        value:
          'Engineered for shallow-water pipeline tie-backs, riser branch additions, bypass connections, and emergency line interventions.',
      },
      {
        label: 'Intervention Mode',
        value:
          'Diver-Assisted shallow-water installation using straightforward mechanical bolting and hydraulic nut-runner tooling.',
      },
      {
        label: 'Size & Pressure Rating',
        value:
          'Fits 2" thru 60" host pipelines rated up to 10,000 psi MAOP, with ANSI B16.5/B16.47, MSS SP-44, or API 6A/17D branch tap flanges.',
      },
      {
        label: 'Sealing & Design Basis',
        value:
          'Inboard Viton elastomer seals with independent collet grip and seal-driver bolts; NACE MR0175 compliant per ASME VIII Div 1/2 and DNVGL-RP-F113.',
      },
    ],
    highlights: [
      'Live Tie-In Without Shutdown or Welding: Eliminates lost production revenue, pipeline purging, and costly hyperbaric welding spreads.',
      'Independent Grip & Seal Setting: Separate collet grip and seal driver bolts prevent pipe wall overstress and elastomer seal extrusion.',
      'Fully Reversible Prior to Cutting: Can be unbolted and recovered completely anytime before the hot tap cutter penetrates the host pipe.',
      'Reduced Pressure Boundary & Compact Envelope: Inboard sealing minimizes the pressurized cavity area and keeps fitting weight low for divers.',
      'Full Structural Reinforcement (1.5× MAOP Tested): Permanently restores full longitudinal and hoop strength around the tapped opening.',
    ],
  },
  {
    id: 'titan-diverless-integritee',
    code: 'TS-DIT-07',
    name: 'Diverless IntegriTee™ Tap',
    principalId: 'titan',
    principalName: 'Titan Subsea Innovations',
    applicationCategory: 'Subsea Pipeline & Repair',
    mediaSuitability: 'Deepwater Flowlines & Export Pipelines',
    operatingEnvironment: 'Deepwater ROV Hot Tap Tie-Ins (up to 10,000 fsw)',
    schematic: 'mechanical-connector',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_am3hsfam3hsfam3h_559633bd.jpeg',
    imageStyle: 'contain-light',
    summary:
      'ROV-installed split mechanical hot tap fitting engineered for deepwater flowlines and pipelines up to 10,000 fsw without shutdown, providing permanent sealing and structural reinforcement.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Enables live, unmanned deepwater pipeline hot tap tie-ins on pressurized flowlines and export trunks without shutting down production.',
      },
      {
        label: 'Applications',
        value:
          'Designed for ultra-deepwater flowlines, PLEM/manifold tie-backs, gas-lift additions, and subsea remediation well beyond diver depth.',
      },
      {
        label: 'Intervention Mode',
        value:
          'ROV Diverless deployment rated up to 10,000 fsw using API 17H ROV torque tool and hydraulic hot-stab actuation panels.',
      },
      {
        label: 'Size & Pressure Rating',
        value:
          'Custom deepwater flowline sizes (e.g., 6" × 2") engineered up to 10,000 psi MAOP; field-proven at 8,900 psi in 5,100 ft water depth.',
      },
      {
        label: 'Sealing & Structural Design',
        value:
          'Inboard Viton elastomer seals combined with permanent mechanical structural collet reinforcement for the remaining design life of the host line.',
      },
    ],
    highlights: [
      'World’s Deepest Proven Hot Tap (5,100 ft / 8,900 psi): Field-proven 6" × 2" high-pressure installation validates deepwater reliability.',
      'True Diverless ROV Deployment (to 10,000 fsw): Clamps, tests, seals, and locks entirely via standard work-class ROV torque and hydraulic interfaces.',
      'Live Deepwater Tie-In Without Shutdown: Avoids catastrophic deepwater hydrate-plugging risks and revenue loss from depressurizing flowlines.',
      'Permanent Structural Life Reinforcement: Reinforced split housing transfers full axial, thermal, and pressure loads across the tapped branch.',
      'NACE & Deepwater Alloy Readiness: Engineered for sour service and extreme hydrostatic ambient pressure conditions.',
    ],
  },
  {
    id: 'secc-hot-stab',
    code: 'SC-HST-01',
    name: 'Hot Stab',
    principalId: 'secc',
    principalName: 'Secc Oil & Gas Ltd',
    applicationCategory: 'ROV Hot Stab',
    mediaSuitability: 'Subsea Hydraulic Fluid, MEG, Methanol & Oil',
    operatingEnvironment: 'ROV Subsea Intervention Panels & Xmas Trees',
    schematic: 'hot-stab',
    imageUrl: '/assets/products/secc-hot-stab.jpg',
    imageStyle: 'contain-light',
    summary:
      'High-integrity ROV-operated subsea hot stab probe and receptacle providing pressure-balanced, non-spill fluid injection and hydraulic actuation underwater.',
    specifications: [
      {
        label: 'Purpose',
        value:
          'Provides pressure-balanced, non-spill ROV fluid transfer and hydraulic intervention between underwater umbilicals and subsea production control trees.',
      },
      {
        label: 'Applications',
        value:
          'Used across ROV intervention panels, subsea Christmas trees, MEG/methanol chemical injection, well acid stimulation, hydraulic BOP/valve actuation, and P&A cement pumping.',
      },
      {
        label: 'Size & Operating Envelope',
        value:
          'Available from 1/2" to 4" nominal bore rated up to 15,000 psi working pressure, 10,000 ft water depth, and -18°C to +121°C service temperatures.',
      },
      {
        label: 'Pressure-Balanced Technology & Interfaces',
        value:
          'Balanced bore geometry neutralizes hydrostatic axial end-loads; offered in single/dual port and HIGHFLOW straight-through designs with Fishtail, T-Bar, or Grab handles and J-type latch.',
      },
      {
        label: 'Materials & Compliance',
        value:
          'Precision-machined in Super Duplex, Inconel, and 316/Nitronic Stainless Steel with HNBR, Viton, or FFKM seals; compliant with API 6A, API 17D, and API 17H / ISO 13628-8.',
      },
    ],
    highlights: [
      'Zero Hydrostatic Axial Kick-Back: Pressure-balanced design eliminates probe ejection force so ROVs hold position effortlessly without latches under load.',
      'Connect & Disconnect Under Full Pressure: Allows live stabbing and extraction at full working pressure with minimal manipulator push/pull force.',
      'Maximum Flow / Near-Zero Pressure Drop: HIGHFLOW straight-through configurations deliver ultra-high injection and stimulation flow rates.',
      'Compact & Lightweight Footprint: Reduces ROV tooling payload, eases panel clearance in congested manifolds, and lowers intervention vessel time.',
      'Heavy Umbilical Side-Load Durability: Rugged hardened guide nose and body tolerate severe umbilical drag and side-loading forces.',
    ],
  },
];

export const CLIENT_EXPERIENCE: ClientExperienceRecord[] = [
  {
    id: 'pertamina-phe',
    customer: 'Pertamina Group',
    entitiesSummary:
      'Pertamina RU IV · RU V · RU VI · Patra Niaga · Kilang Pertamina Balikpapan · Pertamina EP · PHE ONWJ · PHE OSES',
    group: 'pertamina',
    yearSpan: '2014–2025',
    totalDeliveries: 58,
    sites: [
      { site: 'FT Gospier, East Java', years: [2025], deliveries: 4 },
      { site: 'FT Biak, Papua', years: [2025], deliveries: 3 },
      { site: 'FT Manggis, Bali', years: [2025], deliveries: 3 },
      { site: 'Balongan Refinery, Central Java', years: [2020, 2021, 2024], deliveries: 6 },
      { site: 'Balikpapan Refinery, East Kalimantan', years: [2024], deliveries: 2 },
      { site: 'Pengapon Terminal, Semarang, Central Java', years: [2020, 2024], deliveries: 5 },
      { site: 'SHAFTI', years: [2024], deliveries: 2 },
      { site: 'IT Jayapura', years: [2024], deliveries: 1 },
      { site: 'Ardjuna Terminal', years: [2023], deliveries: 7 },
      { site: 'Cilacap Refinery', years: [2016, 2019, 2022], deliveries: 7 },
      { site: 'Cinta Terminal', years: [2017], deliveries: 4 },
      { site: 'DPPU Kualanamu', years: [2014, 2016], deliveries: 3 },
      { site: 'TBBM Ternate', years: [2016], deliveries: 2 },
      { site: 'TBBM Tuban, East Java', years: [], deliveries: 2 },
    ],
  },
  {
    id: 'medco-ep-natuna',
    customer: 'Medco E&P Natuna',
    group: 'upstream-petrochem',
    yearSpan: '2022–2023',
    totalDeliveries: 2,
    sites: [
      { site: 'Belida Field', years: [2023], deliveries: 1 },
      { site: 'Baronang Field', years: [2022], deliveries: 1 },
    ],
  },
  {
    id: 'prima-energi-bawean',
    customer: 'Prima Energi Bawean',
    group: 'upstream-petrochem',
    yearSpan: '2025',
    totalDeliveries: 1,
    sites: [{ site: 'Bawean Field', years: [2025], deliveries: 1 }],
  },
  {
    id: 'tppi',
    customer: 'TPPI',
    group: 'upstream-petrochem',
    yearSpan: '2018–2019',
    totalDeliveries: 2,
    sites: [{ site: 'Tuban, Indonesia', years: [2018, 2019], deliveries: 2 }],
  },
  {
    id: 'petro-storindo-energi',
    customer: 'Petro Storindo Energi',
    group: 'upstream-petrochem',
    yearSpan: '2023',
    totalDeliveries: 1,
    sites: [{ site: 'Sangatta Kutai Timur', years: [2023], deliveries: 1 }],
  },
  {
    id: 'santi-lotte-chemical',
    customer: 'PT. Lotte Chemical Titan',
    group: 'upstream-petrochem',
    yearSpan: '2019',
    totalDeliveries: 1,
    sites: [{ site: 'Cilegon, Banten', years: [2019], deliveries: 1 }],
  },
];

