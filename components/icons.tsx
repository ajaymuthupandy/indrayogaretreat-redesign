type P = { className?: string };
const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const Arrow = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowL = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const Close = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Users = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3 2.9-4.6 5.5-4.6s4.9 1.6 5.5 4.6" /><circle cx="17" cy="9" r="2.4" /><path d="M16 14.6c2.3.2 4 1.6 4.5 4.4" /></svg>);
export const Pin = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);
export const Phone = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 4h3.5l1.8 4.4-2.2 1.4a11 11 0 0 0 6.1 6.1l1.4-2.2L20 15.5V19a1.6 1.6 0 0 1-1.7 1.6C10.5 20.2 3.8 13.5 3.4 5.7A1.6 1.6 0 0 1 5 4z" /></svg>);
export const Mail = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></svg>);
export const Leaf = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19l7-7" /></svg>);
export const Temple = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 3l4 3H8l4-3zM6.5 9h11M8 6l-1.5 3M16 6l1.5 3M7 9v11M17 9v11M4 20h16M10.5 20v-5h3v5" /></svg>);
export const Lotus = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 19c-3-2-4.5-5-4.5-8.5C9.5 11.5 11 13 12 15c1-2 2.5-3.5 4.5-4.5 0 3.5-1.5 6.5-4.5 8.5z" /><path d="M12 15c0-4 0-7 0-10M3 12c2.5 0 4.5 1 6 3M21 12c-2.5 0-4.5 1-6 3M4 19h16" /></svg>);
export const Heart = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>);
export const Compass = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" /></svg>);
export const Home = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" /></svg>);
export const Check = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><circle cx="12" cy="12" r="9" /><path d="M8 12.2l2.7 2.7L16 9.6" /></svg>);
export const Whatsapp = (p: P) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.2-.3-.3-.5-.4z" /></svg>);
export const Insta = (p: P) => (<svg viewBox="0 0 24 24" {...s} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></svg>);
export const Fb = (p: P) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" /></svg>);

/* Crescent knob taken from the logo's moon arc */
export const CrescentKnob = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" {...p}>
    <path d="M30 10a15 15 0 1 0 8 25 13 13 0 1 1-8-25z" fill="#52b788" opacity="0.95" />
    <path d="M12 24h-6m0 0l3-3m-3 3l3 3M36 24h6m0 0l-3-3m3 3l-3 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrescentArc = (p: P & { size?: number }) => (
  <svg viewBox="0 0 200 200" width={p.size || 420} height={p.size || 420} className={p.className} fill="currentColor">
    <path d="M150 22a90 90 0 1 1-118 38 80 80 0 1 0 118-38z" />
  </svg>
);
