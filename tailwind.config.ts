import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: "'Playfair Display', serif",
        sans: "'Inter', sans-serif",
      },
      fontSize: {
        // Desktop
        'h1-desktop': '96px',
        'h2-desktop': '48px',
        'h3-desktop': '32px',
        'body-lg-desktop': '20px',
        'body-desktop': '18px',
        'body-sm-desktop': '14px',
        // Tablet
        'h1-tablet': '72px',
        'h2-tablet': '40px',
        'h3-tablet': '28px',
        'body-lg-tablet': '18px',
        'body-tablet': '16px',
        // Mobile
        'h1-mobile': '48px',
        'h2-mobile': '32px',
        'h3-mobile': '24px',
        'body-lg-mobile': '16px',
        'body-mobile': '16px',
      },
      colors: {
        'bg-primary': '#FFFFFF',
        'bg-secondary': '#FAFAFA',
        'text-primary': '#0A0A0A',
        'text-secondary': '#404040',
        'text-muted': '#808080',
        'accent': '#3B82F6',
        'accent-hover': '#2563EB',
        'border-light': '#E5E5E5',
        'divider': '#F0F0F0',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
        '5xl': '128px',
      },
      lineHeight: {
        'tight': '1.2',
        'normal': '1.5',
        'relaxed': '1.6',
      },
      letterSpacing: {
        'tighter': '-0.02em',
        'tight': '-0.01em',
        'normal': '0em',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      maxWidth: {
        'container': '1280px',
      },
      boxShadow: {
        'sm-light': '0 1px 4px rgba(0, 0, 0, 0.05)',
        'md-light': '0 4px 8px rgba(0, 0, 0, 0.08)',
        'lg-light': '0 8px 16px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
