import type { SchematicVariant } from '../data/companyProfile';

interface EquipmentSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

export function EquipmentSchematic({ variant, className = '' }: EquipmentSchematicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-slate-100/80 dark:bg-slate-900/80 text-[#0F294D] dark:text-slate-200 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical datum grid */}
        <defs>
          <pattern id={`grid-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${variant})`} />
        {/* Center axis datum */}
        <line
          x1="18"
          y1="90"
          x2="302"
          y2="90"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="6 4"
        />

        {renderVariant(variant)}
      </svg>
    </div>
  );
}

function renderVariant(variant: SchematicVariant) {
  switch (variant) {
    case 'petal-coupling':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Left & Right flanges */}
          <rect x="44" y="46" width="14" height="88" rx="2" stroke="currentColor" />
          <rect x="262" y="46" width="14" height="88" rx="2" stroke="currentColor" />
          {/* Coupling body */}
          <path d="M58 60 H148 V120 H58 Z" stroke="currentColor" />
          <path d="M172 60 H262 V120 H172 Z" stroke="currentColor" />
          {/* Break studs */}
          <rect x="148" y="54" width="24" height="8" rx="1" stroke="#0369A1" className="dark:stroke-sky-400" />
          <rect x="148" y="118" width="24" height="8" rx="1" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Petal valve geometry */}
          <path d="M110 62 L145 90 L110 118" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <path d="M210 62 L175 90 L210 118" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <circle cx="160" cy="90" r="6" fill="none" stroke="#0369A1" className="dark:stroke-sky-400" />
          <line x1="26" y1="74" x2="44" y2="74" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="26" y1="106" x2="44" y2="106" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="276" y1="74" x2="294" y2="74" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="276" y1="106" x2="294" y2="106" stroke="currentColor" strokeOpacity="0.5" />
        </g>
      );

    case 'flip-flap':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="48" y="48" width="14" height="84" rx="2" stroke="currentColor" />
          <rect x="258" y="48" width="14" height="84" rx="2" stroke="currentColor" />
          <rect x="62" y="64" width="88" height="52" stroke="currentColor" />
          <rect x="170" y="64" width="88" height="52" stroke="currentColor" />
          {/* Dual flip-flap discs */}
          <path d="M132 66 L146 90 L132 114" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <path d="M188 66 L174 90 L188 114" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <circle cx="132" cy="66" r="3" stroke="currentColor" />
          <circle cx="132" cy="114" r="3" stroke="currentColor" />
          <circle cx="188" cy="66" r="3" stroke="currentColor" />
          <circle cx="188" cy="114" r="3" stroke="currentColor" />
          {/* Center separation plane */}
          <line x1="160" y1="42" x2="160" y2="138" stroke="#0369A1" className="dark:stroke-sky-400" strokeDasharray="3 3" />
          <path d="M90 83 H114 M206 97 H230" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'camlock':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Female coupler */}
          <rect x="64" y="60" width="96" height="60" rx="2" stroke="currentColor" />
          {/* Male adapter */}
          <path d="M160 68 H248 V112 H160" stroke="currentColor" />
          <rect x="248" y="54" width="14" height="72" rx="2" stroke="currentColor" />
          {/* Cam levers top and bottom */}
          <path d="M144 60 L122 36 L102 44" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <path d="M144 120 L122 144 L102 136" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <circle cx="144" cy="60" r="5" stroke="#0369A1" className="dark:stroke-sky-400" />
          <circle cx="144" cy="120" r="5" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Gasket */}
          <rect x="157" y="68" width="6" height="44" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'industrial-breakaway':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="52" y="52" width="12" height="76" rx="2" stroke="currentColor" />
          <rect x="256" y="52" width="12" height="76" rx="2" stroke="currentColor" />
          <path d="M64 66 H152 V114 H64" stroke="currentColor" />
          <path d="M256 66 H168 V114 H256" stroke="currentColor" />
          {/* 3 shear bolts */}
          <line x1="146" y1="54" x2="174" y2="54" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.2" />
          <line x1="146" y1="126" x2="174" y2="126" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.2" />
          <rect x="112" y="72" width="16" height="36" rx="2" stroke="#0369A1" className="dark:stroke-sky-400" />
          <rect x="192" y="72" width="16" height="36" rx="2" stroke="#0369A1" className="dark:stroke-sky-400" />
          <path d="M128 90 H192" stroke="currentColor" strokeOpacity="0.45" />
        </g>
      );

    case 'emergency-release':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Outer release collar */}
          <rect x="134" y="42" width="52" height="96" rx="4" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.8" />
          <rect x="56" y="62" width="78" height="56" stroke="currentColor" />
          <rect x="186" y="62" width="78" height="56" stroke="currentColor" />
          {/* Actuator link */}
          <path d="M160 24 V42" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          <circle cx="160" cy="22" r="4" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Dual shut-off ball geometry */}
          <circle cx="110" cy="90" r="14" stroke="currentColor" />
          <circle cx="210" cy="90" r="14" stroke="currentColor" />
          <line x1="110" y1="76" x2="110" y2="104" stroke="#0369A1" className="dark:stroke-sky-400" />
          <line x1="210" y1="76" x2="210" y2="104" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'dry-break':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Hose unit & Tank unit */}
          <path d="M46 66 H138 L152 54 V126 L138 114 H46 Z" stroke="currentColor" />
          <path d="M274 66 H182 L168 54 V126 L182 114 H274 Z" stroke="currentColor" />
          {/* Flush poppets */}
          <line x1="158" y1="58" x2="158" y2="122" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.2" />
          <line x1="163" y1="58" x2="163" y2="122" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.2" />
          <path d="M90 78 H142 M178 102 H230" stroke="currentColor" strokeOpacity="0.5" />
          {/* Twist lock indicator */}
          <path d="M144 36 C155 30, 166 30, 176 36" stroke="#0369A1" className="dark:stroke-sky-400" />
          <path d="M172 32 L177 36 L171 39" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'leak-clamp':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Continuous pipeline */}
          <line x1="30" y1="68" x2="290" y2="68" stroke="currentColor" />
          <line x1="30" y1="112" x2="290" y2="112" stroke="currentColor" />
          {/* Split sleeve body */}
          <rect x="88" y="48" width="144" height="84" rx="5" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.9" />
          {/* Bolted clamping ribs */}
          {[104, 132, 160, 188, 216].map((x) => (
            <g key={x}>
              <line x1={x} y1="40" x2={x} y2="54" stroke="currentColor" strokeWidth="2" />
              <line x1={x} y1="126" x2={x} y2="140" stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
          {/* Dual seal rings inside */}
          <rect x="98" y="62" width="10" height="56" rx="2" stroke="#0369A1" className="dark:stroke-sky-400" />
          <rect x="212" y="62" width="10" height="56" rx="2" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'swivel-flange':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Pipe neck */}
          <path d="M44 68 H118 L138 50 H156 V130 H138 L118 112 H44" stroke="currentColor" />
          {/* Swivel outer bolt ring */}
          <rect x="156" y="34" width="22" height="112" rx="3" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          {/* Mating flange */}
          <rect x="182" y="38" width="20" height="104" rx="2" stroke="currentColor" />
          <path d="M202 54 L222 68 H276 M202 126 L222 112 H276" stroke="currentColor" />
          {/* Bolt studs */}
          <line x1="148" y1="46" x2="210" y2="46" stroke="#0369A1" className="dark:stroke-sky-400" />
          <line x1="148" y1="134" x2="210" y2="134" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Rotation arc */}
          <path d="M167 22 C176 22, 182 26, 184 31" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'misalignment-flange':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Left straight pipe */}
          <path d="M38 68 H126 V112 H38" stroke="currentColor" />
          <rect x="126" y="44" width="18" height="92" rx="2" stroke="currentColor" />
          {/* Spherical ball joint */}
          <circle cx="162" cy="90" r="28" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          {/* Angled right pipe (12 degree offset) */}
          <g transform="rotate(-12 162 90)">
            <rect x="180" y="46" width="18" height="88" rx="2" stroke="currentColor" />
            <path d="M198 68 H282 M198 112 H282" stroke="currentColor" />
            <line x1="162" y1="90" x2="288" y2="90" stroke="#0369A1" className="dark:stroke-sky-400" strokeDasharray="4 4" />
          </g>
        </g>
      );

    case 'mechanical-connector':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <line x1="32" y1="70" x2="152" y2="70" stroke="currentColor" />
          <line x1="32" y1="110" x2="152" y2="110" stroke="currentColor" />
          <line x1="168" y1="70" x2="288" y2="70" stroke="currentColor" />
          <line x1="168" y1="110" x2="288" y2="110" stroke="currentColor" />
          {/* Connector sleeve */}
          <path d="M84 52 H236 L248 64 V116 L236 128 H84 L72 116 V64 Z" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.8" />
          {/* Gripper collets */}
          <path d="M92 60 L114 70 L92 64 M92 120 L114 110 L92 116" stroke="currentColor" />
          <path d="M228 60 L206 70 L228 64 M228 120 L206 110 L228 116" stroke="currentColor" />
          <rect x="150" y="56" width="20" height="68" rx="2" stroke="currentColor" strokeOpacity="0.4" />
        </g>
      );

    case 'piggable-wye':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Main trunk */}
          <line x1="36" y1="106" x2="284" y2="106" stroke="currentColor" />
          <line x1="36" y1="138" x2="284" y2="138" stroke="currentColor" />
          {/* Branch angled arm */}
          <path d="M126 106 L216 42 L268 42" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.9" />
          <path d="M168 106 L228 66 L268 66" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.9" />
          {/* Forged body reinforcement */}
          <rect x="30" y="98" width="8" height="48" rx="1" stroke="currentColor" />
          <rect x="282" y="98" width="8" height="48" rx="1" stroke="currentColor" />
          <rect x="268" y="34" width="8" height="40" rx="1" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Pig guide bars */}
          <line x1="126" y1="114" x2="178" y2="114" stroke="#0369A1" className="dark:stroke-sky-400" strokeDasharray="3 3" />
        </g>
      );

    case 'qcdc':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="64" width="76" height="52" stroke="currentColor" />
          <rect x="200" y="64" width="76" height="52" stroke="currentColor" />
          {/* Hydraulic latch collar */}
          <path d="M120 46 H200 V134 H120 Z" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2" />
          {/* Dual balanced poppets */}
          <path d="M142 66 V114 M178 66 V114" stroke="currentColor" strokeWidth="2" />
          <circle cx="160" cy="90" r="10" stroke="#0369A1" className="dark:stroke-sky-400" />
          {/* Quick unlatch dogs */}
          <path d="M132 46 L142 32 H178 L188 46" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'weak-link':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Flexible hose ends */}
          <path d="M30 70 H96 M30 110 H96" stroke="currentColor" />
          <path d="M224 70 H290 M224 110 H290" stroke="currentColor" />
          {/* Left & Right half */}
          <rect x="96" y="58" width="58" height="64" rx="3" stroke="currentColor" />
          <rect x="166" y="58" width="58" height="64" rx="3" stroke="currentColor" />
          {/* Calibrated break pins */}
          <line x1="154" y1="68" x2="166" y2="68" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.4" />
          <line x1="154" y1="112" x2="166" y2="112" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.4" />
          {/* Tension arrows */}
          <path d="M58 46 H38 L44 40 M38 46 L44 52" stroke="#0369A1" className="dark:stroke-sky-400" />
          <path d="M262 46 H282 L276 40 M282 46 L276 52" stroke="#0369A1" className="dark:stroke-sky-400" />
        </g>
      );

    case 'hot-stab':
      return (
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* ROV Receptacle funnel */}
          <path d="M180 54 L204 68 H274 V112 H204 L180 126" stroke="currentColor" strokeWidth="1.8" />
          {/* Probe body */}
          <rect x="108" y="72" width="118" height="36" rx="4" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="1.9" />
          {/* Dual O-ring ports */}
          <line x1="196" y1="72" x2="196" y2="108" stroke="currentColor" />
          <line x1="212" y1="72" x2="212" y2="108" stroke="currentColor" />
          {/* ROV T-bar handle */}
          <line x1="108" y1="90" x2="64" y2="90" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="2.2" />
          <line x1="64" y1="64" x2="64" y2="116" stroke="#0369A1" className="dark:stroke-sky-400" strokeWidth="3" />
        </g>
      );
  }
}
