/**
 * takii design system tokens.
 * Source: "Takii Mobile UI/UX" design canvas, Design system · foundations.
 * One loud colour on near-black, big type, almost no chrome.
 * Lime only for play and what is new.
 */
export const colors = {
  ink: '#111111', // ground
  graphite: '#1C1C1C', // cards, sheets
  graphite2: '#222222', // raised: mini player, inputs
  line: '#2A2A2A', // borders, empty bars
  dim: '#6B6B64', // grab handles, inactive dots
  paper: '#F5F5F2', // primary text
  smoke: '#A3A39C', // secondary text
  lime: '#D4FF3A', // play, active, key moments
  moss: '#7FA300', // lime on paper only
  scrim: 'rgba(0,0,0,0.66)',
  limeGlow: 'rgba(212,255,58,0.18)',
  limeWash: 'rgba(212,255,58,0.06)',
} as const;

export const fonts = {
  display: 'Inter_700Bold',
  body: 'Jost_400Regular',
  medium: 'Jost_500Medium',
  semibold: 'Jost_600SemiBold',
  mono: 'JetBrainsMono_400Regular',
} as const;

/** Fibonacci spacing steps from the brand. */
export const space = { xs: 4, s: 8, m: 13, l: 16, xl: 21, xxl: 34 } as const;

export const radius = { s: 8, m: 13, l: 21, xl: 28 } as const;

/** Screen gutter 16 px; player gutter 24 px. */
export const gutter = { screen: 16, player: 24 } as const;

/** Every tap target is at least 44 × 44 px. */
export const tap = 44;
