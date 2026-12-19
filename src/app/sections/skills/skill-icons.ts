/**
 * Tiny, simplified brand marks for skills (24×24 viewBox).
 * Each shape is a path; `fill` / `stroke` default to the icon colour
 * (`currentColor` when `color` is omitted, so it follows the theme).
 */
export interface IconShape {
  d: string;
  /** fill colour override ('none' for stroke-only shapes) */
  fill?: string;
  /** stroke colour; when set the shape is drawn as a line */
  stroke?: string;
  /** use even-odd fill (for cut-out letters) */
  evenodd?: boolean;
  t?: string;
}

export interface SkillIcon {
  /** brand colour; omitted → currentColor (theme-aware for black marks) */
  color?: string;
  shapes: IconShape[];
}

const C = 'currentColor';
const W = '#fff';

const SHIELD = 'M4 2.5 5.6 20 12 22l6.4-2L20 2.5z';
const ELLIPSE = 'M2 12a10 4 0 1 0 20 0a10 4 0 1 0-20 0';

const ICONS: Record<string, SkillIcon> = {
  angular: {
    color: '#dd0031',
    shapes: [
      {
        evenodd: true,
        d: 'M12 2 3 5.3l1.4 12L12 22l7.6-4.7L21 5.3zm0 3.2L7.2 16h1.8l1-2.4h4l1 2.4h1.8zm-1.3 7 1.3-3.1 1.3 3.1z',
      },
    ],
  },
  react: {
    color: '#58c4dc',
    shapes: [
      { d: ELLIPSE, fill: 'none', stroke: C },
      { d: ELLIPSE, fill: 'none', stroke: C, t: 'rotate(60 12 12)' },
      { d: ELLIPSE, fill: 'none', stroke: C, t: 'rotate(120 12 12)' },
      { d: 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0' },
    ],
  },
  'next.js': {
    shapes: [
      {
        evenodd: true,
        d: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.5 7.5h1.6l5.2 7.6V7.5h1.4v9h-1.5L10 8.9v7.6H8.5z',
      },
    ],
  },
  typescript: {
    color: '#3178c6',
    shapes: [
      { d: 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z' },
      {
        fill: W,
        d: 'M5 11h6v1.6H8.9V19H7.1v-6.4H5zm8 0h6v1.6h-4.4v1.3H19V19h-6v-1.6h4.4v-1.5H13z',
      },
    ],
  },
  javascript: {
    color: '#f7df1e',
    shapes: [
      { d: 'M2 2h20v20H2z' },
      {
        fill: '#111',
        d: 'M9.4 11h1.8v6a2 2 0 0 1-2 2H7v-1.6h2.4zm3.6 0h6v1.6h-4.4v1.3H19V19h-6v-1.6h4.4v-1.5H13z',
      },
    ],
  },
  html5: {
    color: '#e34f26',
    shapes: [
      {
        evenodd: true,
        d:
          SHIELD +
          'M8 7h8l-.2 1.8H9.9l.2 2.2h5.5l-.5 6L12 18l-3-1-.2-2.2h1.8l.1 1 1.3.4 1.4-.4.2-2H8.4z',
      },
    ],
  },
  css3: {
    color: '#1572b6',
    shapes: [
      {
        evenodd: true,
        d:
          SHIELD +
          'M8 7h8l-.6 7.6L12 16l-3-1-.2-2h1.8l.1.8 1.3.4 1.4-.4.2-1.8H9.7l-.1-1.6h4.5l.1-1.6H8.1z',
      },
    ],
  },
  sass: {
    color: '#cc6699',
    shapes: [
      { d: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z' },
      {
        fill: 'none',
        stroke: W,
        d: 'M15 8.5c-1-1-4.5-1.5-5.2.5-.8 2.3 5.6 2 4.8 5-.6 2-4.2 1.8-5.6.5',
      },
    ],
  },
  'tailwind css': {
    color: '#38bdf8',
    shapes: [
      {
        d: 'M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4C13.4 11 14.5 12 17 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4C8.4 17 9.5 18 12 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13 9.5 12 7 12z',
      },
    ],
  },
  bootstrap: {
    color: '#7952b3',
    shapes: [
      { d: 'M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z' },
      {
        fill: W,
        evenodd: true,
        d: 'M8.5 6.5h4.3c2 0 3.2 1 3.2 2.6 0 1-.6 1.8-1.5 2.1 1.2.3 2 1.2 2 2.5 0 1.9-1.4 2.8-3.6 2.8H8.5zm2 1.6v2.6h1.9c1 0 1.6-.5 1.6-1.3s-.6-1.3-1.6-1.3zm0 4.1v2.8h2.2c1.2 0 1.8-.5 1.8-1.4s-.6-1.4-1.8-1.4z',
      },
    ],
  },
  'node.js': {
    color: '#5fa04e',
    shapes: [
      { evenodd: true, d: 'M12 2 3.5 7v10l8.5 5 8.5-5V7zm0 3.5L6.5 8.7v6.6l5.5 3.2 5.5-3.2V8.7z' },
    ],
  },
  express: {
    shapes: [{ fill: 'none', stroke: C, d: 'M3 12.5h7a3.5 3.5 0 1 0-1 2.6M14 9l6 7m0-7-6 7' }],
  },
  mongodb: {
    color: '#47a248',
    shapes: [
      { d: 'M12 2c-.5 2-4.5 4.5-4.5 10 0 4 3 6.3 4 7l.3 3h.4l.3-3c1-.7 4-3 4-7 0-5.5-4-8-4.5-10z' },
    ],
  },
  git: {
    color: '#f05032',
    shapes: [
      { d: 'M12 1.5 22.5 12 12 22.5 1.5 12z' },
      { fill: 'none', stroke: W, d: 'M9.5 7.5v9M9.5 7.5l5 5' },
      {
        fill: W,
        d: 'M8 16.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0zm5-4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0z',
      },
    ],
  },
  github: {
    shapes: [
      {
        fill: 'none',
        stroke: C,
        d: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22',
      },
    ],
  },
  vite: {
    color: '#a855f7',
    shapes: [{ d: 'M13 2 4 14h7l-1 8 9-12h-7z' }],
  },
  'rest apis': {
    shapes: [
      {
        fill: 'none',
        stroke: C,
        d: 'M8 4C6 4 6 5 6 7s-1 3-2 5c1 2 2 3 2 5s0 3 2 3M16 4c2 0 2 1 2 3s1 3 2 5c-1 2-2 3-2 5s0 3-2 3',
      },
    ],
  },
  oop: {
    shapes: [{ fill: 'none', stroke: C, d: 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10' }],
  },
  'responsive design': {
    shapes: [{ fill: 'none', stroke: C, d: 'M13 15H3V5h15v3M6 19h7M8 15v4M16 11h5v9h-5z' }],
  },
};

ICONS['express.js'] = ICONS['express'];

export function skillIcon(name: string): SkillIcon | undefined {
  return ICONS[name.toLowerCase()];
}

/** Letters for the fallback badge, e.g. "C++" → "C++", "Material UI" → "MU". */
export function skillInitials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  return name.length <= 3 ? name : name.slice(0, 2);
}
