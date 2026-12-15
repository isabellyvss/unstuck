// Line icons, 24x24, stroke uses currentColor so CSS decides the color.
const line = (paths, size = 22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const icons = {
  search: line('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 18),
  bell: line('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>', 18),
  user: line('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>', 18),
  sparkle: line('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'),
  check: line('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>', 26),
  arrow: line('<path d="M5 12h14M13 6l6 6-6 6"/>', 24),
  calendar: line('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  bars: line('<path d="M4 20v-3M9 20v-7M14 20v-11M19 20V4"/>'),
  speaker: line('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>'),
  lock: line('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 18),
  phone: line('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', 20),
};

// The Unstuck mark: an open "C" with the yellow dot where the person is.
export function mark(size = 24, { gradient = false } = {}) {
  const fill = gradient ? 'url(#unstuck-gradient)' : '#0E7A6B';
  const defs = gradient
    ? '<defs><linearGradient id="unstuck-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A5C52"/><stop offset="1" stop-color="#14B89A"/></linearGradient></defs>'
    : '';

  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${defs}
    <rect width="64" height="64" rx="16" fill="${fill}"/>
    <path d="M38.5 21.5a15 15 0 1 0 0 21" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="46" cy="32" r="6.5" fill="#FFC857"/>
  </svg>`;
}

export const doneCheck = `
  <svg class="done-check" width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
    <circle cx="38" cy="38" r="30" fill="#E3F4EF"/>
    <circle class="done-check-ring" cx="38" cy="38" r="30" fill="none" stroke="#0E7A6B" stroke-width="4" stroke-linecap="round" transform="rotate(-90 38 38)"/>
    <path class="done-check-tick" d="M26 39l8 8 16-17" fill="none" stroke="#0E7A6B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
