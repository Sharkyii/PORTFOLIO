import type { SVGProps } from "react"

// Stylized shark SVG — side profile, minimal geometric style
const SharkLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 200 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Body */}
    <path
      d="M10 95 C30 60, 80 45, 130 50 C160 52, 185 65, 192 80 C185 90, 160 100, 130 102 C80 106, 30 115, 10 95Z"
      fill="#4ade80"
      opacity="0.15"
    />
    <path
      d="M10 95 C30 60, 80 45, 130 50 C160 52, 185 65, 192 80 C185 90, 160 100, 130 102 C80 106, 30 115, 10 95Z"
      stroke="#4ade80"
      strokeWidth="2"
      fill="none"
    />

    {/* Dorsal fin */}
    <path
      d="M90 50 L105 18 L125 50"
      stroke="#4ade80"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="#4ade80"
      fillOpacity="0.1"
    />

    {/* Pectoral fin */}
    <path
      d="M115 90 L130 115 L150 95"
      stroke="#4ade80"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="#4ade80"
      fillOpacity="0.08"
    />

    {/* Tail */}
    <path
      d="M10 95 L-8 72 M10 95 L-8 118"
      stroke="#4ade80"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M10 95 C2 80, -5 70, -8 72 C-4 82, -4 88, 10 95Z"
      fill="#4ade80"
      fillOpacity="0.2"
    />
    <path
      d="M10 95 C2 108, -5 118, -8 118 C-4 108, -4 102, 10 95Z"
      fill="#4ade80"
      fillOpacity="0.2"
    />

    {/* Snout / mouth */}
    <path
      d="M192 80 L200 76 L196 80 L200 84 L192 80Z"
      fill="#4ade80"
    />

    {/* Eye */}
    <circle cx="178" cy="74" r="3" fill="#4ade80" />
    <circle cx="178" cy="74" r="1.2" fill="#0f0e17" />

    {/* Gill lines */}
    <path d="M155 60 Q158 72, 155 84" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M162 58 Q165 72, 162 86" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4" />

    {/* Speed lines */}
    <line x1="40" y1="78" x2="20" y2="78" stroke="#4ade80" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    <line x1="45" y1="85" x2="18" y2="85" stroke="#4ade80" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
    <line x1="40" y1="92" x2="22" y2="92" stroke="#4ade80" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
  </svg>
)

export default SharkLogo
