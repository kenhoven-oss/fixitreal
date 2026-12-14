/**
 * Original schematic diagrams for the snow blower troubleshooter. Drawn from
 * scratch as simple shapes; they show how the parts relate, not any one
 * brand's design. Every figure carries a caption saying so.
 */

const stroke = "#1f2a44";
const fill = "#f3efe6";
const accent = "#b45309";

function Figure({
  title,
  caption,
  children,
  viewBox,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
  viewBox: string;
}) {
  return (
    <figure className="my-6 rounded-md border border-ink-200 bg-white p-4">
      <svg viewBox={viewBox} role="img" aria-label={title} className="h-auto w-full">
        <title>{title}</title>
        {children}
      </svg>
      <figcaption className="mt-2 text-sm text-ink-600">
        {caption} <span className="font-medium">Typical layout. Yours may differ, so check your manual.</span>
      </figcaption>
    </figure>
  );
}

/** Side views of single-, two- and three-stage machines. */
export function StageTypesDiagram() {
  const label = { fontSize: 13, fill: stroke, fontFamily: "sans-serif" } as const;
  return (
    <Figure
      title="Side view of single-stage, two-stage and three-stage snow blowers"
      caption="Single-stage machines use one auger to scoop and throw. Two-stage machines add an impeller (fan) that does the throwing. Three-stage machines add an accelerator between the two."
      viewBox="0 0 720 230"
    >
      {/* ground */}
      <line x1="10" y1="200" x2="710" y2="200" stroke={stroke} strokeWidth="2" />

      {/* single */}
      <g transform="translate(10,0)">
        <rect x="70" y="110" width="110" height="60" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="45" cy="165" r="22" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M115 110 L115 60 L145 40" fill="none" stroke={stroke} strokeWidth="3" />
        <path d="M180 120 L215 75 L225 82 L196 135 Z" fill={fill} stroke={stroke} strokeWidth="2" />
        <text x="50" y="30" {...label}>1 auger</text>
        <text x="50" y="222" {...label}>Single-stage</text>
        <text x="50" y="14" {...label} fontWeight="bold" fill={accent}>1</text>
      </g>

      {/* two */}
      <g transform="translate(250,0)">
        <rect x="30" y="100" width="110" height="70" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="45" cy="170" r="16" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="125" cy="170" r="16" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M90 100 L90 55 L120 35" fill="none" stroke={stroke} strokeWidth="3" />
        <rect x="140" y="125" width="30" height="50" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="185" cy="150" r="20" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
        <path d="M185 130 L195 82 L208 86 L200 135" fill={fill} stroke={stroke} strokeWidth="2" />
        <text x="10" y="30" {...label}>augers</text>
        <text x="150" y="196" {...label} fill={accent}>impeller</text>
        <text x="20" y="222" {...label}>Two-stage</text>
      </g>

      {/* three */}
      <g transform="translate(500,0)">
        <rect x="30" y="100" width="130" height="70" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="45" cy="170" r="16" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="145" cy="170" r="16" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M95 100 L95 55 L125 35" fill="none" stroke={stroke} strokeWidth="3" />
        <rect x="160" y="130" width="22" height="40" fill={fill} stroke={stroke} strokeWidth="2" />
        <rect x="186" y="136" width="14" height="30" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="212" cy="150" r="14" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
        <path d="M212 136 L220 86 L232 90 L224 140" fill={fill} stroke={stroke} strokeWidth="2" />
        <text x="10" y="30" {...label}>augers</text>
        <text x="140" y="196" {...label} fill={accent}>accelerator, impeller</text>
        <text x="20" y="222" {...label}>Three-stage</text>
      </g>
    </Figure>
  );
}

/** Top view of a two-stage auger housing showing where shear pins sit. */
export function ShearPinDiagram() {
  const label = { fontSize: 13, fill: stroke, fontFamily: "sans-serif" } as const;
  return (
    <Figure
      title="Top view of a two-stage auger assembly showing shear pin locations"
      caption="A shear pin links each auger to the shaft. It is made to break in a jam so the gearbox survives. Look at the hubs on each side of the gear case."
      viewBox="0 0 720 220"
    >
      {/* shaft */}
      <rect x="40" y="95" width="640" height="14" fill={fill} stroke={stroke} strokeWidth="2" />
      {/* gear case */}
      <rect x="320" y="60" width="80" height="84" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
      <text x="333" y="108" {...label}>gear case</text>
      {/* left auger */}
      <path d="M60 60 Q150 40 240 60 L240 144 Q150 164 60 144 Z" fill="none" stroke={stroke} strokeWidth="2" />
      <path d="M90 65 L130 140 M150 62 L190 140 M200 62 L225 120" stroke={stroke} strokeWidth="2" fill="none" />
      {/* right auger */}
      <path d="M660 60 Q570 40 480 60 L480 144 Q570 164 660 144 Z" fill="none" stroke={stroke} strokeWidth="2" />
      <path d="M630 65 L590 140 M570 62 L530 140 M520 62 L495 120" stroke={stroke} strokeWidth="2" fill="none" />
      {/* hubs */}
      <rect x="240" y="84" width="40" height="36" fill={fill} stroke={stroke} strokeWidth="2" />
      <rect x="440" y="84" width="40" height="36" fill={fill} stroke={stroke} strokeWidth="2" />
      {/* pins */}
      <circle cx="260" cy="102" r="6" fill={accent} />
      <circle cx="460" cy="102" r="6" fill={accent} />
      <line x1="260" y1="102" x2="260" y2="30" stroke={accent} strokeWidth="2" />
      <line x1="460" y1="102" x2="460" y2="30" stroke={accent} strokeWidth="2" />
      <text x="200" y="24" {...label} fill={accent}>shear pin</text>
      <text x="400" y="24" {...label} fill={accent}>shear pin</text>
      <text x="60" y="190" {...label}>left auger</text>
      <text x="570" y="190" {...label}>right auger</text>
      <text x="260" y="190" {...label}>Power down first. Never reach into the housing.</text>
    </Figure>
  );
}

/** Starting controls on a typical gas machine, viewed from the operator. */
export function StartingControlsDiagram() {
  const label = { fontSize: 13, fill: stroke, fontFamily: "sans-serif" } as const;
  return (
    <Figure
      title="Starting controls on a typical gas snow blower"
      caption="Most no-start problems come back to one of these controls: the key, the fuel valve, the primer, the choke or the throttle."
      viewBox="0 0 720 250"
    >
      {/* engine block */}
      <rect x="230" y="70" width="260" height="130" rx="14" fill={fill} stroke={stroke} strokeWidth="2" />
      <rect x="260" y="40" width="70" height="40" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
      <text x="262" y="34" {...label}>fuel cap</text>
      {/* primer */}
      <circle cx="300" cy="140" r="22" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <line x1="300" y1="118" x2="150" y2="100" stroke={accent} strokeWidth="2" />
      <text x="40" y="96" {...label} fill={accent}>primer bulb</text>
      {/* choke */}
      <rect x="360" y="100" width="70" height="14" rx="7" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <line x1="395" y1="100" x2="395" y2="50" stroke={accent} strokeWidth="2" />
      <text x="355" y="44" {...label} fill={accent}>choke</text>
      {/* fuel valve */}
      <circle cx="440" cy="170" r="12" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <line x1="452" y1="170" x2="560" y2="200" stroke={accent} strokeWidth="2" />
      <text x="500" y="218" {...label} fill={accent}>fuel valve (ON)</text>
      {/* key */}
      <rect x="520" y="90" width="50" height="26" rx="5" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <line x1="545" y1="90" x2="600" y2="60" stroke={accent} strokeWidth="2" />
      <text x="565" y="52" {...label} fill={accent}>safety key</text>
      {/* throttle */}
      <rect x="110" y="170" width="90" height="14" rx="7" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <line x1="200" y1="177" x2="260" y2="177" stroke={accent} strokeWidth="2" />
      <text x="60" y="210" {...label} fill={accent}>throttle (FAST)</text>
      {/* spark plug cap */}
      <rect x="320" y="200" width="26" height="26" rx="4" fill="#e9e1cf" stroke={stroke} strokeWidth="2" />
      <text x="296" y="244" {...label} fill={accent}>spark plug cap</text>
    </Figure>
  );
}
