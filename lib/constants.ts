// lib/constants.ts
export const BREAKPOINTS = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
  ultraWide: 1536,
} as const;

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
  '4xl': '96px',
  '5xl': '128px',
} as const;

export const COLORS = {
  bg: {
    primary: '#FFFFFF',
    secondary: '#FAFAFA',
  },
  text: {
    primary: '#0A0A0A',
    secondary: '#404040',
    muted: '#808080',
  },
  accent: '#3B82F6',
  'accent-hover': '#2563EB',
  border: '#E5E5E5',
  divider: '#F0F0F0',
} as const;

export const TYPOGRAPHY = {
  fonts: {
    serif: "'Playfair Display', serif",
    sans: "'Inter', sans-serif",
  },
  sizes: {
    // Desktop
    'h1-desktop': '96px',
    'h2-desktop': '48px',
    'h3-desktop': '32px',
    'body-large-desktop': '20px',
    'body-regular-desktop': '18px',
    'body-small-desktop': '14px',
    // Tablet
    'h1-tablet': '72px',
    'h2-tablet': '40px',
    'h3-tablet': '28px',
    'body-large-tablet': '18px',
    'body-regular-tablet': '16px',
    // Mobile
    'h1-mobile': '48px',
    'h2-mobile': '32px',
    'h3-mobile': '24px',
    'body-large-mobile': '16px',
    'body-regular-mobile': '16px',
  },
} as const;

export const ANIMATION_TIMING = {
  fast: '150ms',
  standard: '200ms',
  slow: '300ms',
  slowest: '400ms',
} as const;

export const EASING = {
  easeOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;
