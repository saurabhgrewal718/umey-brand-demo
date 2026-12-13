// One icon set for the whole site: 24px grid, 1.5px stroke, square ends. Size comes from CSS (.icon-btn svg is 20px).
import { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": true,
  focusable: false,
};

export const SearchIcon = () => (
  <svg {...base}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L20 20" /></svg>
);
export const UserIcon = () => (
  <svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>
);
// The Umey Closet: saved pieces and intentions.
export const SaveIcon = () => (
  <svg {...base}><path d="M6 3.5h12v17l-6-4.2-6 4.2z" /></svg>
);
export const BagIcon = () => (
  <svg {...base}><path d="M4.5 8h15l-1 12.5h-13z" /><path d="M8.5 8V6.5a3.5 3.5 0 017 0V8" /></svg>
);
export const MenuIcon = () => (
  <svg {...base}><path d="M3.5 7h17M3.5 12h17M3.5 17h17" /></svg>
);
export const CloseIcon = () => (
  <svg {...base}><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" /></svg>
);
export const GlobeIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" /></svg>
);
export const HelpIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.5a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.3" /><path d="M12 16.6v.4" /></svg>
);
// Umey Circle benefits (newsletter pop-up).
export const TicketIcon = () => (
  <svg {...base}><path d="M3.5 6.5h17v3.2a2.3 2.3 0 0 0 0 4.6v3.2h-17v-3.2a2.3 2.3 0 0 0 0-4.6z" /><path d="M9.5 14.5l5-5" /><circle cx="10" cy="10" r=".6" /><circle cx="14" cy="14" r=".6" /></svg>
);
export const LayersIcon = () => (
  <svg {...base}><path d="M12 4l8.5 4.5L12 13 3.5 8.5z" /><path d="M3.5 12.5L12 17l8.5-4.5" /></svg>
);
export const StarIcon = () => (
  <svg {...base}><path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6-5.1-2.8-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z" /></svg>
);
