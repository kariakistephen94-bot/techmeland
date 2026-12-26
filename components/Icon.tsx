import type { ReactNode } from "react";

/** One consistent 1.5px line-icon set, drawn on a 24px grid. */
const paths: Record<string, ReactNode> = {
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </>
  ),
  close: <path d="M5 5l14 14M19 5 5 19" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5m0 3.5v.01" />
    </>
  ),
  quality: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8 7.5 9.5 4.4-1.500 7.500-4.900 7.500-9.500V6L12 3Z" />
      <path d="m8.800 12 2.300 2.300 4.200-4.600" />
    </>
  ),
  supply: (
    <>
      <path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500v-9Z" />
      <path d="M3 7.500 12 12l9-4.500M12 12v9M7.500 5.250l9 4.500" />
    </>
  ),
  support: (
    <>
      <path d="M4.500 13.500v-2a7.500 7.500 0 0 1 15 0v2" />
      <path d="M4.500 13h2.500v5H5.500a1 1 0 0 1-1-1v-4ZM19.500 13H17v5h1.500a1 1 0 0 0 1-1v-4ZM17 18c0 1.700-1.800 2.500-4 2.500" />
    </>
  ),
  customer: (
    <>
      <circle cx="12" cy="8" r="3.500" />
      <path d="M5 20c.500-3.600 3.300-5.500 7-5.500s6.500 1.900 7 5.500" />
    </>
  ),
  range: (
    <>
      <rect x="3.500" y="3.500" width="7" height="7" rx="1.500" />
      <rect x="13.500" y="3.500" width="7" height="7" rx="1.500" />
      <rect x="3.500" y="13.500" width="7" height="7" rx="1.500" />
      <rect x="13.500" y="13.500" width="7" height="7" rx="1.500" />
    </>
  ),
  institution: (
    <>
      <path d="M4 20.500V7l8-3.500L20 7v13.500M2.500 20.500h19" />
      <path d="M12 8.500v5m-2.500-2.500h5M9.500 20.500v-3.500h5v3.500" />
    </>
  ),
  pulse: <path d="M2.500 12.500h4.500l2.500-6 4 11 2.500-5h5.500" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.500v2.500M12 19v2.500M2.500 12h2.500M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700" />
    </>
  ),
  moon: <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />,
  phone: (
    <path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.500 6 8.500 7 8.500-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11Z" />
      <circle cx="12" cy="10" r="2.300" />
    </>
  ),
  chat: <path d="M4 20l1.300-4A8 8 0 1 1 8.300 19L4 20Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.500l3.500 2" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export default function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
