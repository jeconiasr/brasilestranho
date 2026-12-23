interface BrazilMapSvgProps {
  /** Highlight a specific region or coordinate dot [x, y] in 0..240 viewBox */
  focusPin?: { x: number; y: number; label?: string };
  /** Show sample pins representing all 54 locations across Brazil */
  showAllPins?: boolean;
  className?: string;
  dark?: boolean;
}

const SAMPLE_PINS: Array<[number, number]> = [
  // Norte
  [84, 34], [94, 42], [44, 62], [68, 72], [116, 60], [134, 64], [142, 46],
  [54, 88], [92, 92], [128, 88], [138, 102], [108, 114], [146, 80], [72, 104],
  // Nordeste
  [162, 68], [176, 76], [190, 72], [202, 82], [214, 90], [218, 102],
  [208, 112], [194, 122], [176, 116], [162, 104], [182, 96], [202, 96],
  [188, 134], [170, 132], [196, 146], [210, 118], [178, 88], [224, 96],
  // Centro-Oeste
  [104, 132], [126, 138], [144, 136], [150, 126], [118, 156], [136, 154],
  [154, 146], [122, 174],
  // Sudeste
  [172, 156], [188, 158], [198, 166], [184, 176], [166, 174], [152, 180],
  [164, 186], [176, 184],
  // Sul
  [140, 194], [152, 200], [146, 212], [156, 216], [134, 224], [144, 232],
];

/** Simplified cartographic silhouette of Brazil inspired by IBGE contour lines */
export function BrazilMapSvg({
  focusPin,
  showAllPins = false,
  className = '',
  dark = false,
}: BrazilMapSvgProps) {
  const landFill = dark ? '#34302A' : '#E5DBC7';
  const strokeColor = dark ? 'rgba(245,240,230,0.32)' : 'rgba(37,35,31,0.38)';
  const gridColor = dark ? 'rgba(245,240,230,0.08)' : 'rgba(37,35,31,0.08)';
  const pinColor = '#B71C1C';

  return (
    <svg
      viewBox="0 0 240 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cartographic graticule lines */}
      <line x1="0" y1="62" x2="240" y2="62" stroke={gridColor} strokeDasharray="3 4" />
      <line x1="0" y1="124" x2="240" y2="124" stroke={gridColor} strokeDasharray="3 4" />
      <line x1="0" y1="186" x2="240" y2="186" stroke={gridColor} strokeDasharray="3 4" />
      <line x1="60" y1="0" x2="60" y2="248" stroke={gridColor} strokeDasharray="3 4" />
      <line x1="120" y1="0" x2="120" y2="248" stroke={gridColor} strokeDasharray="3 4" />
      <line x1="180" y1="0" x2="180" y2="248" stroke={gridColor} strokeDasharray="3 4" />

      {/* Outer silhouette of Brazil */}
      <path
        d="M84 18 L98 22 L106 32 L120 30 L132 38 L142 32 L150 42 L148 56 L160 62 L176 66 L192 66 L208 74 L222 86 L224 102 L214 118 L206 132 L198 148 L194 166 L186 178 L168 184 L158 196 L154 214 L144 232 L134 238 L124 226 L128 210 L122 194 L112 182 L104 168 L96 150 L90 132 L78 124 L60 116 L40 106 L28 96 L32 82 L44 74 L56 60 L66 44 L72 28 Z"
        fill={landFill}
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Macro-region dividing hairlines */}
      <path
        d="M150 56 L146 118 L124 128 L96 126"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <path
        d="M146 118 L174 134 L198 148"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <path
        d="M124 128 L138 164 L168 184"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <path
        d="M122 194 L158 196"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="2 3"
        opacity="0.7"
      />

      {showAllPins &&
        SAMPLE_PINS.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 6 === 0 ? 3.2 : 2.3}
            fill={i % 5 === 0 ? '#F2C230' : pinColor}
            stroke={dark ? '#25231F' : '#F5F0E6'}
            strokeWidth="0.9"
          />
        ))}

      {focusPin && (
        <g>
          <circle
            cx={focusPin.x}
            cy={focusPin.y}
            r="9"
            fill="rgba(183, 28, 28, 0.2)"
          />
          <circle
            cx={focusPin.x}
            cy={focusPin.y}
            r="4.5"
            fill={pinColor}
            stroke="#F5F0E6"
            strokeWidth="1.5"
          />
        </g>
      )}

      {/* Subtle Fernando de Noronha archipelago */}
      <circle cx="232" cy="70" r="2" fill={landFill} stroke={strokeColor} strokeWidth="0.8" />
    </svg>
  );
}
