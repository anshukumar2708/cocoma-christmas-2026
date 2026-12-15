import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function MusicIcon(props: IconProps) {
  return (
    <svg {...stroke} strokeWidth={1.8} {...props}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}

export function FoodIcon(props: IconProps) {
  return (
    <svg {...stroke} strokeWidth={1.8} {...props}>
      <path d="M4 3v7a3 3 0 0 0 3 3v8M7 3v7M10 3v7a3 3 0 0 1-3 3" />
      <path d="M19 21V3c-2.5 1-4 3.5-4 7v4h4" />
    </svg>
  );
}

export function GamesIcon(props: IconProps) {
  return (
    <svg {...stroke} strokeWidth={1.8} {...props}>
      <path d="M6.5 7h11A4.5 4.5 0 0 1 22 11.5v1.7a3.8 3.8 0 0 1-6.9 2.2L14 14h-4l-1.1 1.4A3.8 3.8 0 0 1 2 13.2v-1.7A4.5 4.5 0 0 1 6.5 7z" />
      <path d="M7 10v3M5.5 11.5h3" />
      <circle cx="16" cy="10.6" r=".6" fill="currentColor" />
      <circle cx="18" cy="12.4" r=".6" fill="currentColor" />
    </svg>
  );
}

export function PhotosIcon(props: IconProps) {
  return (
    <svg {...stroke} strokeWidth={1.8} {...props}>
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.5-2h6.4l1.5 2h1.8A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
      <circle cx="12" cy="13" r="3.6" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...stroke} strokeWidth={2} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4M12 13.5v4M10 15.5h4" />
    </svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <rect x="4" y="12" width="24" height="16" rx="2.5" fill="#FFF000" />
      <rect x="2.5" y="8" width="27" height="6" rx="2" fill="#FFF85C" />
      <rect x="14" y="8" width="4" height="20" fill="#E8212E" />
      <path
        d="M16 8c-2-4-7-6-8-3s5 3 8 3zm0 0c2-4 7-6 8-3s-5 3-8 3z"
        fill="#FFF000"
        stroke="#B5121E"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
