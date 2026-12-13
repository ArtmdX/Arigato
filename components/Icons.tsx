type IconProps = { size?: number; color?: string; strokeWidth?: number };

export function WhatsAppIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
  );
}

export function ChevronLeft({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function ChevronRight({ size = 18, color = "currentColor", strokeWidth = 2.2 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#D7261E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

const seg = { width: 32, height: 32, viewBox: "0 0 24 24", fill: "none", stroke: "#D7261E", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function BowlIcon() {
  return (
    <svg {...seg}>
      <path d="M3 11h18" /><path d="M5 11a7 7 0 0 0 14 0" /><path d="M8 3l2 6" /><path d="M16 3l-2 6" />
    </svg>
  );
}

export function FishIcon() {
  return (
    <svg {...seg}>
      <path d="M2 12c3-4 7-6 11-6 3 0 6 2 7 6-1 4-4 6-7 6-4 0-8-2-11-6z" /><path d="M20 12l2-3v6z" /><circle cx="8" cy="11" r="1" />
    </svg>
  );
}

export function CartIcon() {
  return (
    <svg {...seg}>
      <path d="M3 4h2l2.4 11h11L21 7H6.2" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" />
    </svg>
  );
}

export function HouseIcon() {
  return (
    <svg {...seg}>
      <path d="M4 21V8l8-5 8 5v13" /><path d="M9 21v-6h6v6" />
    </svg>
  );
}
