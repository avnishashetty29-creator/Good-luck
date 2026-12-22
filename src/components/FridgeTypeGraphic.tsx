import { FridgeTypeKey } from '../data/siteData';

interface FridgeTypeGraphicProps {
  type: FridgeTypeKey;
  className?: string;
}

export function FridgeTypeGraphic({ type, className = 'w-full h-36' }: FridgeTypeGraphicProps) {
  const stroke = '#0755C9';
  const navy = '#092B59';
  const ice = '#EAF4FF';
  const mid = '#2583E8';

  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="220" height="140" rx="10" fill={ice} />
      {/* Subtle architectural floor line */}
      <line x1="28" y1="120" x2="192" y2="120" stroke="#C5DCF7" strokeWidth="1.5" />

      {type === 'single-door' && (
        <g transform="translate(80, 18)">
          <rect x="0" y="0" width="60" height="102" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <line x1="10" y1="30" x2="10" y2="56" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="14" width="32" height="18" rx="3" fill={ice} stroke="#B5D4F7" strokeWidth="1.2" />
          <path d="M24 23H36M30 18V28" stroke={mid} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="6" y1="96" x2="54" y2="96" stroke="#D8E6F7" strokeWidth="1.5" />
        </g>
      )}

      {type === 'double-door' && (
        <g transform="translate(76, 14)">
          <rect x="0" y="0" width="68" height="106" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <line x1="0" y1="36" x2="68" y2="36" stroke={navy} strokeWidth="2" />
          <line x1="10" y1="12" x2="10" y2="26" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="10" y1="48" x2="10" y2="74" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="26" y="13" width="28" height="12" rx="2" fill={ice} stroke="#B5D4F7" strokeWidth="1.2" />
          <circle cx="50" cy="52" r="3" fill={mid} opacity="0.45" />
          <circle cx="50" cy="64" r="3" fill={mid} opacity="0.25" />
        </g>
      )}

      {type === 'triple-door' && (
        <g transform="translate(74, 14)">
          <rect x="0" y="0" width="72" height="106" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <line x1="0" y1="32" x2="72" y2="32" stroke={navy} strokeWidth="1.8" />
          <line x1="0" y1="74" x2="72" y2="74" stroke={navy} strokeWidth="1.8" />
          <line x1="10" y1="10" x2="10" y2="22" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="10" y1="42" x2="10" y2="62" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="10" y1="84" x2="10" y2="96" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="24" y="83" width="36" height="14" rx="2" fill={ice} stroke="#B5D4F7" strokeWidth="1.2" />
        </g>
      )}

      {type === 'side-by-side' && (
        <g transform="translate(62, 16)">
          <rect x="0" y="0" width="96" height="104" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <line x1="44" y1="0" x2="44" y2="104" stroke={navy} strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="70" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="52" y1="28" x2="52" y2="70" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="10" y="22" width="18" height="26" rx="3" fill={ice} stroke={mid} strokeWidth="1.4" />
          <line x1="64" y1="30" x2="84" y2="30" stroke="#C5DCF7" strokeWidth="2" strokeLinecap="round" />
          <line x1="64" y1="44" x2="84" y2="44" stroke="#C5DCF7" strokeWidth="2" strokeLinecap="round" />
          <line x1="64" y1="58" x2="84" y2="58" stroke="#C5DCF7" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {type === 'frost-free' && (
        <g transform="translate(68, 16)">
          <rect x="0" y="0" width="84" height="104" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <line x1="0" y1="38" x2="84" y2="38" stroke={navy} strokeWidth="1.8" />
          <path d="M22 18C32 10 52 10 62 18" stroke={mid} strokeWidth="2" strokeLinecap="round" />
          <path d="M28 26C36 21 48 21 56 26" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M22 54V82M42 50V86M62 54V82" stroke={mid} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 4" />
          <path d="M18 76L22 82L26 76M38 80L42 86L46 80M58 76L62 82L66 76" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {type === 'direct-cool' && (
        <g transform="translate(76, 16)">
          <rect x="0" y="0" width="68" height="104" rx="6" fill="#FFFFFF" stroke={navy} strokeWidth="2" />
          <rect x="10" y="10" width="48" height="26" rx="3" fill={ice} stroke={stroke} strokeWidth="1.6" />
          <path d="M22 23H46M34 15V31M27 17L41 29M41 17L27 29" stroke={mid} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="54" x2="56" y2="54" stroke="#C5DCF7" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="74" x2="56" y2="74" stroke="#C5DCF7" strokeWidth="2" strokeLinecap="round" />
          <rect x="12" y="84" width="44" height="12" rx="2" fill={ice} stroke="#B5D4F7" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}
