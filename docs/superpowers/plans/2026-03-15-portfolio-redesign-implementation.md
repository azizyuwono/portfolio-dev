# Portfolio Redesign - Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, accessibility-first portfolio website (azizyuwono.dev) with Next.js 16.1.6, Motion (formerly Framer Motion), and Tailwind CSS v4 featuring responsive typography, subtle motion, and WCAG 2.1 Level AAA compliance.

**Architecture:** Next.js 16.1.6 App Router with TypeScript, Tailwind CSS v4 (@tailwindcss/vite) for styling, Motion for animations, custom React hooks for parallax/scroll-reveal effects. Light mode only. Responsive design (320px-1440px). Static generation for pages with ISR for project updates.

**Tech Stack:** Next.js 16.1.6, React 19.2.0, TypeScript 5, Tailwind CSS v4 (@tailwindcss/vite), Motion (motion/react), Playfair Display + Inter fonts, Vercel Web Analytics, Vercel deployment.

⚠️ **Browser Support:** Tailwind CSS v4 requires Safari 16.4+, Chrome 111+, Firefox 128+ (modern browsers only).

---

## Chunk 1: Foundation & Design System

### Task 1: Initialize Next.js project & configure TypeScript

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `.prettierrc`

- [ ] **Step 1: Create Next.js 16.1.6 project**

```bash
npx create-next-app@latest azizyuwono-dev --typescript --app --latest
```

Or specify exact version:
```bash
npm create next-app -- azizyuwono-dev --typescript --app
npm install next@16.1.6
```

Answer prompts:
- ESLint: Yes
- Tailwind CSS: Yes
- src/ directory: No
- App Router: Yes (default)
- Import alias: Yes (@/*)

- [ ] **Step 2: Update `package.json` with scripts**

```json
{
  "name": "azizyuwono-dev",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "16.1.6",
    "react": "19.2.0",
    "react-dom": "19.2.0",
    "motion": "^11.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5",
    "tailwindcss": "^4"
  }
}
```

- [ ] **Step 3: Install dependencies**

```bash
npm install
```

- [ ] **Step 4: Update `tsconfig.json` for strict mode**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    },
    "moduleResolution": "node"
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 5: Update `next.config.ts`**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [320, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=31536000; includeSubDomains'
        }
      ]
    }
  ]
}

export default nextConfig
```

- [ ] **Step 6: Create `.prettierrc`**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false
}
```

- [ ] **Step 7: Verify setup**

```bash
npm run type-check
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "chore: initialize Next.js 15 project with TypeScript"
```

---

### Task 2: Configure Tailwind CSS & design tokens

**Files:**
- Modify: `tailwind.config.ts`
- Create: `app/globals.css`
- Create: `lib/constants.ts`

- [ ] **Step 1: Create design tokens in constants**

```typescript
// lib/constants.ts
export const BREAKPOINTS = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
  ultraWide: 1536,
} as const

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
} as const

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
} as const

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
} as const

export const ANIMATION_TIMING = {
  fast: '150ms',
  standard: '200ms',
  slow: '300ms',
  slowest: '400ms',
} as const

export const EASING = {
  easeOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const
```

- [ ] **Step 2: Update `tailwind.config.ts` (v4 with @tailwindcss/vite)**

```typescript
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
      boxShadow: {
        'sm-light': '0 1px 4px rgba(0, 0, 0, 0.05)',
        'md-light': '0 4px 8px rgba(0, 0, 0, 0.08)',
        'lg-light': '0 8px 16px rgba(0, 0, 0, 0.1)',
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
```

- [ ] **Step 3: Create `app/globals.css` (Tailwind v4 syntax)**

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

@import "tailwindcss";

/* Base Styles */
html {
  scroll-behavior: smooth;
}

body {
  @apply bg-white text-text-primary font-sans;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Typography */
h1 {
  @apply font-serif font-bold leading-tight letter-spacing-tighter;
}

h2 {
  @apply font-serif font-semibold leading-tight letter-spacing-tighter;
}

h3 {
  @apply font-serif font-medium leading-tight letter-spacing-tighter;
}

p {
  @apply leading-relaxed text-text-secondary;
}

a {
  @apply transition-colors duration-200 ease-premium;
}

/* Responsive Typography */
@media (min-width: 1024px) {
  h1 {
    @apply text-h1-desktop;
  }
  h2 {
    @apply text-h2-desktop;
  }
  h3 {
    @apply text-h3-desktop;
  }
  .text-body-lg {
    @apply text-body-lg-desktop;
  }
  .text-body {
    @apply text-body-desktop;
  }
  .text-body-sm {
    @apply text-body-sm-desktop;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  h1 {
    @apply text-h1-tablet;
  }
  h2 {
    @apply text-h2-tablet;
  }
  h3 {
    @apply text-h3-tablet;
  }
  .text-body-lg {
    @apply text-body-lg-tablet;
  }
  .text-body {
    @apply text-body-tablet;
  }
}

@media (max-width: 767px) {
  h1 {
    @apply text-h1-mobile;
  }
  h2 {
    @apply text-h2-mobile;
  }
  h3 {
    @apply text-h3-mobile;
  }
  .text-body-lg {
    @apply text-body-lg-mobile;
  }
  .text-body {
    @apply text-body-mobile;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Focus Styles */
:focus-visible {
  @apply outline-2 outline-offset-2 outline-accent;
}

/* Custom Animations */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes underlineGrow {
  from {
    width: 0;
    left: 50%;
  }
  to {
    width: 100%;
    left: 0;
  }
}

/* Skip Link (Accessibility) */
.skip-link {
  @apply absolute top-0 left-0 bg-accent text-white px-4 py-2 -translate-y-12 focus:translate-y-0 transition-transform duration-200;
}
```

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.ts app/globals.css lib/constants.ts
git commit -m "chore: configure Tailwind CSS design system with tokens"
```

---

### Task 3: Set up fonts & root layout

**Files:**
- Create: `app/layout.tsx`
- Create: `lib/fonts.ts`

- [ ] **Step 1: Create font configuration**

```typescript
// lib/fonts.ts
import { Playfair_Display, Inter } from 'next/font/google'

export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})
```

- [ ] **Step 2: Create root layout**

```typescript
// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { playfairDisplay, inter } from '@/lib/fonts'

export const metadata: Metadata = {
  title: 'Aziz Yuwono - Full-Stack Developer & Creative Technologist',
  description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
  keywords: ['Full-Stack Developer', 'React', 'TypeScript', 'Next.js', 'Web Design'],
  authors: [{ name: 'Aziz Yuwono' }],
  creator: 'Aziz Yuwono',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://azizyuwono.dev',
    title: 'Aziz Yuwono - Full-Stack Developer & Creative Technologist',
    description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
    siteName: 'Aziz Yuwono',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aziz Yuwono - Full-Stack Developer',
    description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://azizyuwono.dev" />
      </head>
      <body className="bg-white text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Verify layout**

```bash
npm run dev
```

Open `http://localhost:3000` and confirm:
- Page loads without errors
- Fonts load correctly (Playfair + Inter visible)
- Skip link is accessible (Tab to reveal)

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx lib/fonts.ts
git commit -m "feat: add root layout with font configuration"
```

---

## Chunk 2: UI Components

### Task 4: Create Button component

**Files:**
- Create: `components/ui/button.tsx`

- [ ] **Step 1: Build reusable Button**

```typescript
// components/ui/button.tsx
import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  asChild?: boolean
  href?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-sans font-semibold transition-all duration-150 ease-premium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-hover active:scale-95',
    secondary: 'border-2 border-accent text-accent hover:bg-accent hover:text-white active:scale-95',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const styles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={`inline-block ${styles}`}>
        {children}
      </a>
    )
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Test Button component**

```bash
npm run dev
```

Create a temporary test file to verify Button renders:

```typescript
// app/test-button.tsx (temporary)
import { Button } from '@/components/ui/button'

export default function TestButton() {
  return (
    <div className="p-8 space-y-4">
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="primary" size="lg">Large Button</Button>
    </div>
  )
}
```

Add to `app/page.tsx` temporarily, then remove after verification.

- [ ] **Step 3: Commit**

```bash
git add components/ui/button.tsx
git commit -m "feat: add reusable Button component"
```

---

### Task 5: Create Navigation component

**Files:**
- Create: `components/ui/nav.tsx`

- [ ] **Step 1: Build Navigation**

```typescript
// components/ui/nav.tsx
'use client'

import React, { useState } from 'react'
import Link from 'next/link'

interface NavLink {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border-light"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-lg font-bold text-text-primary hover:text-accent transition-colors duration-200"
            aria-label="Aziz Yuwono - Home"
          >
            AY
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-accent group-hover:w-full group-hover:left-0 transition-all duration-200 ease-premium" />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col items-center space-y-1.5 p-2"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-text-primary transition-all duration-200 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-text-primary transition-all duration-200 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-text-primary transition-all duration-200 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-border-light pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block font-sans text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200 py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: Test Navigation**

Add to `app/layout.tsx` after the skip link:

```typescript
import { Nav } from '@/components/ui/nav'

// Inside RootLayout body:
<Nav />
<main id="main-content" className="pt-16 md:pt-20">
  {children}
</main>
```

Verify:
- Nav appears at top
- Desktop nav shows underline hover
- Mobile hamburger works (responsive)
- Links navigate correctly

- [ ] **Step 3: Commit**

```bash
git add components/ui/nav.tsx
git commit -m "feat: add Navigation component with responsive menu"
```

---

### Task 6: Create Footer component

**Files:**
- Create: `components/ui/footer.tsx`

- [ ] **Step 1: Build Footer**

```typescript
// components/ui/footer.tsx
import Link from 'next/link'
import { Button } from './button'

interface SocialLink {
  label: string
  href: string
  icon: string
}

const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/azizyuwono', icon: '→' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/azizyuwono', icon: '→' },
  { label: 'Twitter', href: 'https://twitter.com/azizyuwono', icon: '→' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-border-light py-16 md:py-24">
      <div className="max-w-container mx-auto px-4 md:px-8">
        {/* Contact Section */}
        <div className="mb-16 md:mb-24">
          <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-8">
            LET'S WORK TOGETHER
          </h2>
          <p className="text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-8 max-w-2xl">
            Have an idea or project in mind? I'd love to hear from you. Let's create something remarkable together.
          </p>
          <Button variant="primary" href="mailto:aziz@azizyuwono.dev">
            Send an Email
          </Button>
        </div>

        {/* Social Links */}
        <div className="mb-12 pb-12 border-t border-border-light">
          <p className="text-sm font-sans text-text-muted mb-4">Follow my work</p>
          <div className="flex gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200"
                aria-label={link.label}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center border-t border-border-light pt-8">
          <p className="font-sans text-xs text-text-muted">
            © {currentYear} Aziz Yuwono. Handcrafted with care.
          </p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Add Footer to layout**

```typescript
// app/layout.tsx
import { Footer } from '@/components/ui/footer'

// Inside RootLayout body, after main:
<main id="main-content" className="pt-16 md:pt-20">
  {children}
</main>
<Footer />
```

- [ ] **Step 3: Test Footer**

Verify:
- Footer appears at bottom
- Contact section visible
- Social links clickable
- Responsive padding

- [ ] **Step 4: Commit**

```bash
git add components/ui/footer.tsx
git commit -m "feat: add Footer component with contact section"
```

---

### Task 7: Create Scroll Indicator component

**Files:**
- Create: `components/ui/scroll-indicator.tsx`

- [ ] **Step 1: Build Scroll Indicator**

```typescript
// components/ui/scroll-indicator.tsx
'use client'

import { motion } from 'motion/react'

export function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-sans text-xs text-text-muted uppercase tracking-wider">
        Scroll to explore
      </p>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-6 h-10 border-2 border-text-muted rounded-full flex items-center justify-center"
      >
        <div className="w-1 h-2 bg-text-muted rounded-full" />
      </motion.div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/scroll-indicator.tsx
git commit -m "feat: add ScrollIndicator component with Framer Motion"
```

---

## Chunk 3: Homepage Components & Page

### Task 8: Create Hero component

**Files:**
- Create: `components/home/hero.tsx`

- [ ] **Step 1: Build Hero section**

```typescript
// components/home/hero.tsx
'use client'

import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { ScrollIndicator } from '@/components/ui/scroll-indicator'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 pt-20 md:pt-0">
      <motion.div
        className="max-w-4xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Heading */}
        <motion.h1 variants={itemVariants} className="font-serif font-bold text-text-primary leading-tight letter-spacing-tighter mb-6 md:mb-8">
          AZIZ AHMAD RIZQI YUWONO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-text-secondary mb-12"
        >
          Full-Stack Developer & Creative Technologist
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-20"
        >
          <Button variant="primary" href="#work">
            View My Work
          </Button>
          <Button variant="secondary" href="#contact">
            Get In Touch
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 md:bottom-12"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Test Hero**

Update `app/page.tsx`:

```typescript
import { Hero } from '@/components/home/hero'

export default function Home() {
  return (
    <>
      <Hero />
    </>
  )
}
```

Verify:
- Heading and subtitle animate on load
- Buttons visible and clickable
- Scroll indicator pulses at bottom
- Responsive on mobile/tablet/desktop

- [ ] **Step 3: Commit**

```bash
git add components/home/hero.tsx
git commit -m "feat: add Hero component with Framer Motion animations"
```

---

### Task 9: Create Featured Projects component

**Files:**
- Create: `components/home/featured-projects.tsx`
- Create: `lib/projects.ts` (template data)

- [ ] **Step 1: Create projects template data**

```typescript
// lib/projects.ts
export interface Project {
  id: string
  slug: string
  title: string
  role: string
  year: number
  description: string
  thumbnail?: string
  link?: string
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'project-one',
    title: 'Project One',
    role: 'Full-Stack Developer',
    year: 2025,
    description: 'A beautiful web application showcasing modern design patterns.',
    thumbnail: '/images/projects/project-one.jpg',
    link: '/work/project-one',
  },
  {
    id: '2',
    slug: 'project-two',
    title: 'Project Two',
    role: 'Lead Developer',
    year: 2025,
    description: 'An innovative solution for a complex technical challenge.',
    thumbnail: '/images/projects/project-two.jpg',
    link: '/work/project-two',
  },
  {
    id: '3',
    slug: 'project-three',
    title: 'Project Three',
    role: 'Creative Technologist',
    year: 2024,
    description: 'A thoughtfully designed digital experience.',
    thumbnail: '/images/projects/project-three.jpg',
    link: '/work/project-three',
  },
  {
    id: '4',
    slug: 'project-four',
    title: 'Project Four',
    role: 'Full-Stack Developer',
    year: 2024,
    description: 'Pushing boundaries of web technology and design.',
    thumbnail: '/images/projects/project-four.jpg',
    link: '/work/project-four',
  },
]
```

- [ ] **Step 2: Build Featured Projects component**

```typescript
// components/home/featured-projects.tsx
'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { projects } from '@/lib/projects'

export function FeaturedProjects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  return (
    <section id="work" className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-container mx-auto">
        <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-12 md:mb-16">
          Featured Work
        </h2>

        <motion.div
          className="space-y-8 md:space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.slice(0, 4).map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="border-b border-border-light pb-8 md:pb-12 last:border-b-0"
            >
              <div className="flex items-start gap-4 md:gap-8 group">
                {/* Project Number */}
                <span className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-light text-text-muted flex-shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Project Info */}
                <div className="flex-1 min-w-0">
                  <Link href={project.link || `/work/${project.slug}`} className="block">
                    <h3 className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors duration-200">
                      {project.title}
                    </h3>
                  </Link>

                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4 text-text-secondary font-sans text-sm">
                    <span>{project.role}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{project.year}</span>
                  </div>

                  <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <Link
                    href={project.link || `/work/${project.slug}`}
                    className="font-sans text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200 inline-block"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-border-light"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            href="/work"
            className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200"
          >
            View All Work →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Test Featured Projects**

Update `app/page.tsx`:

```typescript
import { Hero } from '@/components/home/hero'
import { FeaturedProjects } from '@/components/home/featured-projects'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
    </>
  )
}
```

Verify:
- Projects list displays
- Hover effects work (title color change)
- Numbered projects (01, 02, etc.)
- "View All Work" link visible
- Responsive layout

- [ ] **Step 4: Commit**

```bash
git add components/home/featured-projects.tsx lib/projects.ts
git commit -m "feat: add Featured Projects component with sample data"
```

---

### Task 10: Create About Teaser component

**Files:**
- Create: `components/home/about-teaser.tsx`

- [ ] **Step 1: Build About Teaser**

```typescript
// components/home/about-teaser.tsx
'use client'

import Link from 'next/link'
import { motion } from 'motion/react'

export function AboutTeaser() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-bg-secondary">
      <div className="max-w-container mx-auto">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <blockquote className="mb-8 md:mb-12">
            <p className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-medium italic text-text-primary leading-tight">
              "I craft thoughtful digital experiences that blend technology, design, and human-centered thinking to solve real problems."
            </p>
          </blockquote>

          <Link
            href="/about"
            className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200 inline-block"
          >
            Read My Story →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to homepage**

Update `app/page.tsx`:

```typescript
import { Hero } from '@/components/home/hero'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { AboutTeaser } from '@/components/home/about-teaser'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AboutTeaser />
    </>
  )
}
```

- [ ] **Step 3: Test About Teaser**

Verify:
- Quote displays centered
- "Read My Story" link visible
- Background color different from white
- Hover effect works

- [ ] **Step 4: Commit**

```bash
git add components/home/about-teaser.tsx
git commit -m "feat: add About Teaser component to homepage"
```

---

## Chunk 4: Case Studies & Additional Pages

### Task 11: Create Case Study components

**Files:**
- Create: `components/case-study/hero.tsx`
- Create: `components/case-study/metadata-grid.tsx`
- Create: `components/case-study/sections.tsx`

- [ ] **Step 1: Create Case Study Hero**

```typescript
// components/case-study/hero.tsx
'use client'

import { motion } from 'motion/react'

interface CaseStudyHeroProps {
  title: string
  subtitle?: string
  imageUrl?: string
}

export function CaseStudyHero({ title, subtitle, imageUrl }: CaseStudyHeroProps) {
  return (
    <section className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-bg-secondary">
      {/* Background Image */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-white text-center leading-tight letter-spacing-tighter">
          {title}
        </h1>
        {subtitle && (
          <p className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-white/90 mt-4 max-w-2xl text-center">
            {subtitle}
          </p>
        )}
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Create Metadata Grid**

```typescript
// components/case-study/metadata-grid.tsx
interface MetadataItem {
  label: string
  value: string
}

interface MetadataGridProps {
  items: MetadataItem[]
}

export function MetadataGrid({ items }: MetadataGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 md:py-16 border-t border-b border-border-light">
      {items.map((item) => (
        <div key={item.label}>
          <p className="font-sans text-xs md:text-sm text-text-muted uppercase tracking-wider mb-2">
            {item.label}
          </p>
          <p className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create Content Sections**

```typescript
// components/case-study/sections.tsx
'use client'

import { motion } from 'motion/react'

interface ContentSection {
  title: string
  content: string
  imageUrl?: string
}

interface SectionsProps {
  sections: ContentSection[]
}

export function CaseStudySections({ sections }: SectionsProps) {
  return (
    <div className="space-y-16 md:space-y-24">
      {sections.map((section, index) => (
        <motion.section
          key={section.title}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Text (left on even, right on odd) */}
          <div className={index % 2 === 1 ? 'md:order-2' : ''}>
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-4 md:mb-6">
              {section.title}
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed">
              {section.content}
            </p>
          </div>

          {/* Image (right on even, left on odd) */}
          {section.imageUrl && (
            <div className={index % 2 === 1 ? 'md:order-1' : ''}>
              <img
                src={section.imageUrl}
                alt={section.title}
                className="w-full h-auto rounded-sm"
              />
            </div>
          )}
        </motion.section>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/case-study/
git commit -m "feat: add Case Study components (hero, metadata, sections)"
```

---

### Task 12: Create dynamic case study page

**Files:**
- Modify: `lib/projects.ts` (extend with case study data)
- Create: `app/work/[slug]/page.tsx`
- Create: `app/work/page.tsx`

- [ ] **Step 1: Extend projects with case study data**

```typescript
// lib/projects.ts (add to existing)
export interface CaseStudy {
  sections: ContentSection[]
  metadata: MetadataItem[]
  nextProject?: string
}

export interface ContentSection {
  title: string
  content: string
  imageUrl?: string
}

export interface MetadataItem {
  label: string
  value: string
}

// Add case studies to each project object
export const projectDetails: Record<string, CaseStudy> = {
  'project-one': {
    metadata: [
      { label: 'Client', value: 'Tech Startup' },
      { label: 'Role', value: 'Full-Stack Developer' },
      { label: 'Year', value: '2025' },
      { label: 'Status', value: 'Launched' },
    ],
    sections: [
      {
        title: 'The Challenge',
        content: 'Lorem ipsum dolor sit amet. This is where you describe the client challenge and project context. Focus on the problem, not the solution yet.',
      },
      {
        title: 'Our Approach',
        content: 'Lorem ipsum dolor sit amet. Describe your approach, methodology, and how you tackled the problem. Showcase your thinking and process.',
        imageUrl: '/images/projects/project-one-process.jpg',
      },
      {
        title: 'The Solution',
        content: 'Lorem ipsum dolor sit amet. Highlight the solution, key features, and technical decisions. Show the final product.',
        imageUrl: '/images/projects/project-one-final.jpg',
      },
      {
        title: 'Results & Impact',
        content: 'Lorem ipsum dolor sit amet. Share measurable results: performance improvements, user engagement, revenue impact, etc. Numbers tell the story.',
      },
    ],
    nextProject: 'project-two',
  },
  // Add similar structure for other projects
}
```

- [ ] **Step 2: Create case study page**

```typescript
// app/work/[slug]/page.tsx
import type { Metadata } from 'next'
import { projects, projectDetails } from '@/lib/projects'
import { CaseStudyHero } from '@/components/case-study/hero'
import { MetadataGrid } from '@/components/case-study/metadata-grid'
import { CaseStudySections } from '@/components/case-study/sections'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/ui/footer'
import Link from 'next/link'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug)
  return {
    title: `${project?.title || 'Project'} - Aziz Yuwono`,
    description: project?.description || 'Case study project',
  }
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug)
  const caseStudy = projectDetails[params.slug]

  if (!project || !caseStudy) {
    return <div>Project not found</div>
  }

  const nextProject = projects.find((p) => p.slug === caseStudy.nextProject)

  return (
    <>
      <CaseStudyHero
        title={project.title}
        subtitle={project.description}
        imageUrl={project.thumbnail}
      />

      <main className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-container mx-auto">
          {/* Metadata Grid */}
          <MetadataGrid items={caseStudy.metadata} />

          {/* Content Sections */}
          <div className="py-16 md:py-24">
            <CaseStudySections sections={caseStudy.sections} />
          </div>

          {/* Next Project Navigation */}
          {nextProject && (
            <div className="py-16 md:py-24 border-t border-border-light">
              <p className="font-sans text-sm text-text-muted uppercase tracking-wider mb-4">
                Next Project
              </p>
              <Link href={nextProject.link || `/work/${nextProject.slug}`}>
                <h3 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200">
                  {nextProject.title} →
                </h3>
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
```

- [ ] **Step 3: Create work archive page**

```typescript
// app/work/page.tsx
import type { Metadata } from 'next'
import { projects } from '@/lib/projects'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Footer } from '@/components/ui/footer'

export const metadata: Metadata = {
  title: 'My Work - Aziz Yuwono',
  description: 'A collection of projects showcasing my work as a full-stack developer and creative technologist.',
}

export default function WorkPage() {
  return (
    <>
      <main className="pt-20 md:pt-28">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-container mx-auto">
            <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-text-primary mb-6 md:mb-8">
              My Work
            </h1>
            <p className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-text-secondary max-w-2xl">
              A curated selection of projects that showcase my expertise in full-stack development, design, and creative technology.
            </p>
          </div>
        </section>

        {/* Projects List */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-container mx-auto space-y-8 md:space-y-12">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="border-b border-border-light pb-8 md:pb-12 last:border-b-0 group"
              >
                <Link href={project.link || `/work/${project.slug}`}>
                  <div className="flex items-start gap-4 md:gap-8">
                    <span className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-light text-text-muted flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary group-hover:text-accent transition-colors duration-200 mb-2">
                        {project.title}
                      </h2>
                      <div className="flex flex-col md:flex-row gap-2 md:gap-4 mb-4 text-text-secondary font-sans text-sm">
                        <span>{project.role}</span>
                        <span className="hidden md:inline">•</span>
                        <span>{project.year}</span>
                      </div>
                      <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add app/work/ lib/projects.ts
git commit -m "feat: add case study pages and work archive"
```

---

### Task 13: Create About & Contact pages

**Files:**
- Create: `app/about/page.tsx`
- Create: `app/contact/page.tsx`

- [ ] **Step 1: Create About page**

```typescript
// app/about/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/ui/footer'

export const metadata: Metadata = {
  title: 'About Me - Aziz Yuwono',
  description: 'Learn more about my background, skills, and approach to creative technology.',
}

export default function AboutPage() {
  return (
    <>
      <main className="pt-20 md:pt-28">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-container mx-auto max-w-3xl">
            <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-text-primary mb-8 md:mb-12">
              About Me
            </h1>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16 md:py-24 px-4 md:px-8 space-y-16 md:space-y-24">
          <div className="max-w-container mx-auto max-w-3xl">
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-6 md:mb-8">
              Who I Am
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed mb-4">
              I'm Aziz, a full-stack developer and creative technologist passionate about building thoughtful digital experiences. With expertise spanning frontend, backend, and design, I specialize in creating products that are both beautiful and functional.
            </p>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed">
              Over the past several years, I've worked with startups and established companies to solve complex problems through technology and design.
            </p>
          </div>

          <div className="max-w-container mx-auto max-w-3xl border-t border-border-light pt-16 md:pt-24">
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-6 md:mb-8">
              My Approach
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed mb-4">
              I believe in starting with understanding. Every project begins with deep dive into the problem space—understanding the users, constraints, and opportunities.
            </p>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed">
              From there, I craft solutions that are thoughtful, scalable, and delight users at every interaction.
            </p>
          </div>

          <div className="max-w-container mx-auto max-w-3xl border-t border-border-light pt-16 md:pt-24">
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-6 md:mb-8">
              Skills & Tech Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {[
                'React',
                'TypeScript',
                'Next.js',
                'Node.js',
                'Python',
                'PostgreSQL',
                'Tailwind CSS',
                'Framer Motion',
                'AWS',
              ].map((skill) => (
                <div key={skill} className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 px-4 md:px-8 border-t border-border-light">
          <div className="max-w-container mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-6 md:mb-8">
              Let's Work Together
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-8">
              Have a project or idea you'd like to discuss? I'd love to hear from you.
            </p>
            <Button variant="primary" href="/contact">
              Get In Touch
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Create Contact page**

```typescript
// app/contact/page.tsx
'use client'

import type { Metadata } from 'next'
import { FormEvent, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/ui/footer'

export const metadata: Metadata = {
  title: 'Contact - Aziz Yuwono',
  description: 'Get in touch with me for projects, collaborations, or inquiries.',
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    try {
      // Replace with your actual form submission endpoint
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      setIsSuccess(true)
      e.currentTarget.reset()
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <main className="pt-20 md:pt-28">
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-container mx-auto max-w-3xl">
            <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-text-primary mb-6 md:mb-8">
              Get In Touch
            </h1>
            <p className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-text-secondary mb-12 md:mb-16">
              Whether you have a project idea, want to collaborate, or simply want to say hello—I'd love to hear from you.
            </p>

            {isSuccess ? (
              <div className="bg-bg-secondary border border-border-light rounded-sm p-8 text-center">
                <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-4">
                  Thank You!
                </h2>
                <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary">
                  I've received your message and will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-sans text-sm font-medium text-text-primary mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop bg-bg-secondary border border-border-light px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block font-sans text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop bg-bg-secondary border border-border-light px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-sans text-sm font-medium text-text-primary mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop bg-bg-secondary border border-border-light px-4 md:px-6 py-3 md:py-4 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className={isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}

            {/* Alternative */}
            <div className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-border-light">
              <p className="font-sans text-sm text-text-muted mb-4">
                Prefer email? Reach out directly:
              </p>
              <a
                href="mailto:aziz@azizyuwono.dev"
                className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200"
              >
                aziz@azizyuwono.dev
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add app/about/page.tsx app/contact/page.tsx
git commit -m "feat: add About and Contact pages"
```

---

## Chunk 5: Animations, Hooks & Accessibility

### Task 14: Create custom hooks for animations

**Files:**
- Create: `hooks/useReducedMotion.ts`
- Create: `hooks/useParallax.ts`
- Create: `hooks/useScrollReveal.ts`

- [ ] **Step 1: Create useReducedMotion hook**

```typescript
// hooks/useReducedMotion.ts
'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}
```

- [ ] **Step 2: Create useParallax hook**

```typescript
// hooks/useParallax.ts
'use client'

import { useRef, useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

interface UseParallaxOptions {
  speed?: number
  disabled?: boolean
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { speed = 0.3, disabled = false } = options
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (disabled || prefersReducedMotion) return

    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const elementCenter = rect.top + rect.height / 2
      const distance = elementCenter - windowHeight / 2
      setOffset(distance * speed * -1)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed, disabled, prefersReducedMotion])

  return {
    ref,
    style: {
      transform: `translateY(${offset}px)`,
    },
  }
}
```

- [ ] **Step 3: Create useScrollReveal hook**

```typescript
// hooks/useScrollReveal.ts
'use client'

import { useRef, useEffect, useState } from 'react'

interface ScrollRevealOptions {
  threshold?: number
  rootMargin?: string
}

export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = '-100px' } = options
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, rootMargin])

  return {
    ref,
    isVisible,
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add hooks/
git commit -m "feat: add custom hooks for animations (useReducedMotion, useParallax, useScrollReveal)"
```

---

### Task 15: Implement Framer Motion animation presets

**Files:**
- Create: `lib/animations.ts`

- [ ] **Step 1: Create animation presets**

```typescript
// lib/animations.ts
import { Variants } from 'framer-motion'

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export const scaleHoverVariants: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.15,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}

export const underlineHoverVariants: Variants = {
  initial: { width: 0, left: '50%' },
  hover: {
    width: '100%',
    left: 0,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1],
    },
  },
}
```

- [ ] **Step 2: Commit**

```bash
git add lib/animations.ts
git commit -m "feat: add Framer Motion animation presets"
```

---

### Task 16: Accessibility audit & fixes

**Files:**
- Create: `lib/a11y.ts` (accessibility helpers)
- Update: All existing pages and components

- [ ] **Step 1: Create a11y helpers**

```typescript
// lib/a11y.ts
export const a11yConfig = {
  // WCAG AAA contrast ratios
  contrastRatios: {
    normal: '7:1', // 7:1 for normal text
    large: '4.5:1', // 4.5:1 for large text (18px+)
  },

  // Focus outline styles
  focusStyles: `
    outline: 2px solid #3B82F6;
    outline-offset: 2px;
  `,

  // Skip link styles
  skipLink: `
    position: absolute;
    top: 0;
    left: 0;
    background: #3B82F6;
    color: white;
    padding: 0.5rem 1rem;
    transform: translateY(-100%);
    transition: transform 0.2s;
  `,
}

// Helper to check if element is keyboard accessible
export function isKeyboardAccessible(element: HTMLElement): boolean {
  const tabIndex = element.getAttribute('tabindex')
  const isButton = element.tagName === 'BUTTON'
  const isLink = element.tagName === 'A'
  const isForm = ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)

  return isButton || isLink || isForm || (tabIndex !== null && Number(tabIndex) >= 0)
}

// Helper for ARIA labels
export function getAccessibleLabel(element: HTMLElement): string {
  const ariaLabel = element.getAttribute('aria-label')
  const ariaLabelledBy = element.getAttribute('aria-labelledby')

  if (ariaLabel) return ariaLabel
  if (ariaLabelledBy) {
    const labelElement = document.getElementById(ariaLabelledBy)
    return labelElement?.textContent || ''
  }

  return element.textContent || ''
}
```

- [ ] **Step 2: Run accessibility audit on all pages**

Create a test checklist:

```typescript
// tests/accessibility-checklist.md
# Accessibility Audit Checklist (WCAG 2.1 Level AAA)

## Color & Contrast
- [ ] All text meets 7:1 contrast ratio (AAA)
- [ ] No color alone conveys information
- [ ] Focus indicators visible (tested with Tab)
- [ ] Verified with: Wave, Axe DevTools, or manual check

## Semantic HTML
- [ ] Proper heading hierarchy (h1 → h2 → h3, no skips)
- [ ] Forms have explicit <label> elements
- [ ] Buttons use <button> tag
- [ ] Links use <a> tag
- [ ] <nav>, <main>, <article>, <section> used correctly

## Keyboard Navigation
- [ ] Tab navigates all interactive elements
- [ ] No keyboard traps
- [ ] Tab order is logical (top-to-bottom, left-to-right)
- [ ] Shift+Tab navigates backwards
- [ ] Enter/Space activate buttons
- [ ] Escape closes modals/menus

## Images & Media
- [ ] All images have descriptive alt text
- [ ] Decorative images have alt="" + aria-hidden="true"
- [ ] GIFs/videos have captions
- [ ] No flashing content (no strobing)

## Motion & Animation
- [ ] prefers-reduced-motion respected (all animations disabled)
- [ ] No auto-playing videos/animations
- [ ] Page works with animations disabled

## Screen Reader Support
- [ ] aria-label on icon-only buttons
- [ ] aria-describedby on complex sections
- [ ] Live regions for dynamic content
- [ ] Skip link to main content (keyboard accessible)

## Testing Tools
- [ ] Wave (wave.webaim.org)
- [ ] Axe DevTools (Chrome extension)
- [ ] Lighthouse Accessibility score ≥ 90
- [ ] Manual keyboard navigation test
```

- [ ] **Step 3: Implement fixes based on audit**

Common fixes needed:
1. Ensure all buttons/links have focus outlines
2. Add aria-labels to icon buttons
3. Verify heading hierarchy
4. Test with keyboard only
5. Check WAVE tool for errors

Apply fixes to components as needed.

- [ ] **Step 4: Commit**

```bash
git add lib/a11y.ts tests/accessibility-checklist.md
git commit -m "feat: add accessibility helpers and audit checklist (WCAG AAA)"
```

---

## Chunk 6: Analytics & Deployment

### Task 17: Add Vercel Web Analytics

**Files:**
- Create: `lib/analytics.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create analytics setup**

```typescript
// lib/analytics.ts
export function setupAnalytics() {
  // Vercel Web Analytics setup
  if (typeof window !== 'undefined') {
    // Analytics will auto-track with Vercel deployment
    console.log('Analytics enabled (Vercel Web Analytics)')
  }
}

export const trackEvent = (name: string, data?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).va) {
    (window as any).va('event', { name, ...data })
  }
}

export const trackPageView = (path: string) => {
  if (typeof window !== 'undefined' && (window as any).va) {
    (window as any).va('pageview', { path })
  }
}
```

- [ ] **Step 2: Update layout to include analytics script**

```typescript
// app/layout.tsx (add to head)
import Script from 'next/script'

<Script
  src="https://cdn.vercel-analytics.com/v1/script.js"
  strategy="afterInteractive"
/>
```

- [ ] **Step 3: Commit**

```bash
git add lib/analytics.ts
git commit -m "feat: add Vercel Web Analytics integration"
```

---

### Task 18: Build & test for production

**Files:**
- Verify all files

- [ ] **Step 1: Build project**

```bash
npm run build
```

Expected: Build succeeds with no errors or warnings.

- [ ] **Step 2: Run type checking**

```bash
npm run type-check
```

Expected: No TypeScript errors.

- [ ] **Step 3: Run production server locally**

```bash
npm run build && npm run start
```

Visit `http://localhost:3000` and verify:
- All pages load
- Navigation works
- Animations smooth
- Forms functional
- No console errors

- [ ] **Step 4: Lighthouse audit**

Run Lighthouse in Chrome DevTools:
- [ ] Performance > 90
- [ ] Accessibility > 90
- [ ] Best Practices > 90
- [ ] SEO > 90

Address any issues found.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "build: verify production build and Lighthouse scores"
```

---

### Task 19: Deploy to Vercel

**Files:**
- Create: `vercel.json` (optional configuration)

- [ ] **Step 1: Create vercel.json**

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm ci",
  "env": {
    "NEXT_PUBLIC_SITE_URL": "@site-url"
  },
  "headers": [
    {
      "source": "/:path*",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

- [ ] **Step 2: Push to Git**

```bash
git add vercel.json
git commit -m "chore: add Vercel configuration"
git push origin main
```

- [ ] **Step 3: Deploy via Vercel CLI or GitHub**

Option A (Vercel CLI):
```bash
npm i -g vercel
vercel deploy --prod
```

Option B (GitHub):
- Connect repo to Vercel dashboard
- Auto-deploys on push to main

- [ ] **Step 4: Verify deployment**

Visit `https://azizyuwono.dev` and confirm:
- Site loads
- All pages accessible
- Analytics working
- Performance good (Lighthouse)

- [ ] **Step 5: Final commit**

```bash
git log --oneline
# Review recent commits, ensure all are clean
```

---

## Final Checklist

- [ ] All pages created & tested
- [ ] Responsive design verified (320px, 768px, 1024px, 1440px)
- [ ] Accessibility audit passed (WCAG AAA)
- [ ] Lighthouse score > 90
- [ ] Animations smooth (60fps)
- [ ] Analytics integrated
- [ ] Deployed to Vercel
- [ ] Domain configured
- [ ] SEO metadata complete
- [ ] All commits clean & descriptive
- [ ] No console errors or warnings

---

**Status:** Ready for Implementation
**Next Step:** Execute via superpowers:subagent-driven-development or superpowers:executing-plans
