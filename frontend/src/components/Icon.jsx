import React from "react";

const paths = {
  fish: <><path d="M6 12c3-5 8-7 14-7-1.2 2-1.7 4.4-1.7 7s.5 5 1.7 7C14 19 9 17 6 12Z"/><path d="M6 12 2 8v8l4-4Z"/><circle cx="15.5" cy="10.5" r=".8" fill="currentColor" stroke="none"/></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M7 12h10"/><circle cx="12" cy="12" r="3"/></>,
  upload: <><path d="M12 16V4m-5 5 5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 16-5-5a2 2 0 0 0-3 0L4 20"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.5" r=".7" fill="currentColor" stroke="none"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  x: <path d="m6 6 12 12M6 18 18 6"/>,
  refresh: <><path d="M20 11a8 8 0 1 0-2.3 6M20 4v7h-7"/></>,
  tank: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 11c3-2 6 2 9 0s6 2 9 0M8 17h.01m4 0h.01m4 0h.01"/></>,
  thermometer: <><path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0Z"/><path d="M12 10v7"/><circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none"/></>,
  droplet: <path d="M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z"/>,
  heart: <path d="M20 8.5c0 4-8 9-8 9s-8-5-8-9c0-5 5-6 8-2 3-4 8-3 8 2Z"/>,
  food: <><path d="M4 12h16a8 8 0 0 1-16 0Zm8-3V3m-4 6V6m8 3V6M7 21h10"/></>,
  group: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-5a4 4 0 0 1 5 4v1"/></>,
  book: <><path d="M12 6c-3-3-6-3-9-2v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 2Zm0 0v15"/></>,
  spark: <><path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3Z"/></>,
  camera: <><path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="14" r="4"/></>,
  light: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  warning: <><path d="M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3l8-14Z"/><path d="M12 9v4m0 4h.01"/></>,
};

export default function Icon({ name, size = 20, className = "" }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.info}</svg>;
}
