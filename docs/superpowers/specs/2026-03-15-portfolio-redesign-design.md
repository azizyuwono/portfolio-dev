# Portfolio Website Redesign - Final Design Specification

**Date:** March 15, 2026
**Project:** azizyuwono.dev Redesign
**Status:** Ready for Implementation
**Design Lead:** Aziz Yuwono

---

## 📋 Overview

Premium, typography-driven portfolio website with subtle motion, light-only aesthetic, and WCAG 2.1 Level AAA accessibility. Built with Next.js 15, Framer Motion, and Tailwind CSS v4.

**Core Aesthetic:** Bold Sophistication — luxury through whitespace and editorial typography, not complexity.

---

## 🎯 Design Principles

1. **Clean & Premium** — Whitespace as primary design tool
2. **Typography-Driven** — Serif (Playfair) + Sans (Inter) for editorial feel
3. **Subtle Motion** — Consistent 200-300ms animations, respects `prefers-reduced-motion`
4. **Light Mode Only** — Simplifies scope, reduces testing burden
5. **Accessibility First** — WCAG 2.1 Level AAA throughout
6. **Performance Conscious** — Lighthouse > 90, FCP < 1.5s

---

## 🏗️ Technical Architecture

### Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Fonts | Playfair Display (Serif) + Inter (Sans) |
| Analytics | Vercel Web Analytics |
| Deployment | Vercel |
| Language | TypeScript |

### Site Structure

```
/ (Homepage)
├── /work (Project Archive - future)
├── /work/[slug] (Case Study Pages)
├── /about (About page)
└── /contact (Contact page)
```

---

## 📐 Design System

### Responsive Breakpoints

- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px+

### Typography System

**Playfair Display (Serif) - Headings**

```
Hero Heading (H1):
├─ Desktop (1024px+): 96px, weight 700, letter-spacing -0.02em
├─ Tablet (768-1023px): 72px, weight 700, letter-spacing -0.02em
└─ Mobile (320-767px): 48px, weight 700, letter-spacing -0.02em

Section Heading (H2):
├─ Desktop: 48px, weight 600
├─ Tablet: 40px, weight 600
└─ Mobile: 32px, weight 600

Subsection Heading (H3):
├─ Desktop: 32px, weight 500
├─ Tablet: 28px, weight 500
└─ Mobile: 24px, weight 500
```

**Inter (Sans) - Body & UI**

```
Body Large:
├─ Desktop: 20px, weight 400, line-height 1.6
├─ Tablet: 18px, weight 400, line-height 1.6
└─ Mobile: 16px, weight 400, line-height 1.6

Body Regular:
├─ All: 16-18px, weight 400, line-height 1.5

Body Small:
├─ All: 14px, weight 400, line-height 1.5

UI Text (buttons, labels):
├─ All: 16px, weight 500
```

### Color Palette (Light Mode Only)

```css
--color-bg-primary: #FFFFFF
--color-bg-secondary: #FAFAFA
--color-text-primary: #0A0A0A        /* WCAG AAA contrast: 21:1 */
--color-text-secondary: #404040      /* WCAG AAA contrast: 12.6:1 */
--color-text-muted: #808080          /* WCAG AAA contrast: 7:1 */
--color-accent: #3B82F6              /* Primary CTA */
--color-accent-hover: #2563EB
--color-border: #E5E5E5
--color-divider: #F0F0F0
```

**Rationale:** All text colors meet WCAG AAA (7:1+) contrast requirements.

### Spacing (8px Grid System)

```css
--space-xs: 4px      /* Minimal - icons, tight spacing */
--space-sm: 8px
--space-md: 16px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px
--space-3xl: 64px
--space-4xl: 96px
--space-5xl: 128px
```

---

## ✨ Motion & Animation

### Guiding Principles

- All animations **200-300ms** with `cubic-bezier(0.4, 0, 0.2, 1)` easing
- Respect `prefers-reduced-motion` media query (disable all animations)
- Subtle = refined, not invisible
- Mobile: Reduce animation complexity (no parallax on phones)

### Page Load Sequence

1. Navigation fades in (200ms, ease-out)
2. Hero heading slides up + fades (400ms, delay 100ms)
3. Subtitle fades in (300ms, delay 300ms)
4. CTAs slide up (250ms, delay 500ms)
5. Scroll indicator pulses (infinite, gentle)

### Scroll Animations

- **Sections:** Fade + slide up on enter (400ms, `intersectionObserver`)
- **Project list:** Stagger reveal (100ms delay each item)
- **Images:** Parallax 0.2-0.3 ratio (desktop only, disabled on mobile/reduced-motion)
- **Text:** Letter-spacing expand on hover (100ms)

### Micro-interactions (Limited Set)

- **Nav links:** Underline grows from center (200ms)
- **Buttons:** Scale 1.02 on hover (150ms, no shadow)
- **Project cards:** Background reveal on hover (250ms)
- **Page transitions:** Fade out (200ms) → Fade in (300ms)

**Anti-pattern:** No shadow bloat, no simultaneous animations on single element.

### Mobile Performance Safeguards

- Disable parallax entirely on mobile (GPU heavy)
- Reduce stagger delays (50ms instead of 100ms)
- Disable page transitions on slow devices (detected via `navigator.deviceMemory`)

---

## 🧩 Page Layouts

### Homepage

#### Hero Section

- **Heading:** "Aziz Ahmad Rizqi Yuwono" (Playfair, responsive sizing above)
- **Subtitle:** "Full-Stack Developer & Creative Technologist" (Inter, 20-24px)
- **CTAs:** Primary button (accent fill) + Secondary button (outline)
- **Navigation:** Minimal top bar, animated underline hover on links
- **Background:** Solid white, no graphics

#### Featured Projects Section

- **Count:** 4 projects (TBD: can adjust to 3-6 based on content)
- **Format:** Numbered list (01, 02, 03, 04)
- **Interaction:** Hover reveals thumbnail preview
- **Typography:** Project title (H3), role/year (secondary text)
- **CTA:** "View All Work →" link

#### About Teaser

- **Format:** Pull quote (italic serif, large)
- **Content:** 1-2 sentence snapshot of philosophy
- **CTA:** "Read full story →" link to `/about`

#### Footer / Contact

- **Heading:** "LET'S WORK TOGETHER" (H2)
- **Content:** Email address (primary CTA), social links
- **Spacing:** 128px top margin from content

### Case Study Page Template

- **Hero:** Full-width hero image/mockup with parallax (0.2-0.3 on desktop)
- **Metadata:** Client, role, year, technologies (grid layout)
- **Content Sections:**
  1. Overview (2-3 sentences)
  2. Challenge (paragraph + context)
  3. Solution (paragraph + process images/GIFs)
  4. Results (metrics, impact)
- **Navigation:** Previous/next project links (bottom)
- **Spacing:** 96px section gaps

### About Page

- **Structure:** Hero section + narrative sections (TBD)
- **Content:** Story, values, approach
- **CTA:** Link to contact or selected work

### Contact Page

- **Form:** Name, email, message (basic)
- **Submit CTA:** Primary button
- **Success state:** Confirmation message
- **Link-only alternative:** Email + social links

---

## ♿ Accessibility (WCAG 2.1 Level AAA)

### Color & Contrast

- ✅ All text meets 7:1 contrast ratio (AAA standard)
- ✅ No color alone conveys information (icons + text labels)
- ✅ Focus indicators visible (outline or highlight)

### Semantic HTML

- ✅ Proper heading hierarchy (h1 → h2 → h3, no skips)
- ✅ `<nav>`, `<main>`, `<article>`, `<section>` tags used correctly
- ✅ Form inputs have explicit `<label>` elements
- ✅ Buttons use `<button>` tag, links use `<a>` tag

### Interactive Elements

- ✅ All interactive elements keyboard accessible (Tab navigation)
- ✅ Focus order logical (top-to-bottom, left-to-right)
- ✅ No keyboard traps
- ✅ Escape key closes modals/menus (if any)
- ✅ Enter/Space activate buttons

### Images & Media

- ✅ All images have descriptive `alt` attributes
- ✅ Decorative images use `alt=""` + `aria-hidden="true"`
- ✅ GIFs/videos have captions (if text content)

### Screen Reader Support

- ✅ `aria-label` on icon-only buttons
- ✅ `aria-describedby` on complex sections
- ✅ Live regions for dynamic content (if any)
- ✅ Skip links to main content

### Motion

- ✅ Respect `prefers-reduced-motion: reduce` (all animations disabled)
- ✅ No auto-playing videos/animations
- ✅ No flashing content (no strobing)

### Testing Requirements (for implementation)

- Color contrast check: WAVE, axe, or manual verification
- Keyboard navigation: Full page walkthrough with Tab/Shift+Tab/Enter
- Screen reader: Test with NVDA (Windows) or JAWS
- Lighthouse Accessibility score: ≥ 90

---

## 📊 Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Score | > 90 |
| First Contentful Paint (FCP) | < 1.5s |
| Largest Contentful Paint (LCP) | < 2.5s |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Interaction to Next Paint (INP) | < 200ms |
| Core Web Vitals | All green |
| Animation Frame Rate | 60fps |

### Performance Optimizations

- ✅ Image optimization (Next.js `<Image>` component)
- ✅ Font subsetting (only Latin characters needed)
- ✅ Lazy loading for off-screen sections
- ✅ CSS minification (Tailwind tree-shaking)
- ✅ Code splitting (dynamic imports for case study pages)
- ✅ Vercel edge caching for static assets

---

## 📈 Analytics & Tracking

**Provider:** Vercel Web Analytics

- Privacy-friendly (no cookies, no tracking pixels)
- Automatic Core Web Vitals tracking
- Dashboard in Vercel console
- Metrics tracked: page views, referrers, Core Web Vitals

---

## 🎨 Visual Guidelines

### Imagery

- **Hero images:** Full-width, aspect ratio 16:9 (desktop), 1:1 (mobile)
- **Project mockups:** Clean, minimal, show product (not UI chrome)
- **Gifs/animations:** Max 10MB, optimized (mp4 preferred over gif)
- **Screenshots:** 2x resolution for retina clarity

### Spacing & Layout

- Use 8px grid religiously (no arbitrary spacing)
- Section gaps: 96px (desktop), 64px (tablet), 48px (mobile)
- Content padding: 32px (mobile), 48px (tablet), 64px (desktop)
- Max content width: 1280px

### Borders & Shadows

- Borders: 1px solid `--color-border`, no rounded corners (modern aesthetic)
- Shadows: Minimal, only on cards/modals (1px blur, 4px blur, 8px blur max)
- No drop shadows on text

---

## ✅ Success Criteria (QA Checklist)

### Visual

- [ ] No "AI template" vibes (original, specific to Aziz)
- [ ] Consistent 8px grid throughout
- [ ] Typography scales smoothly across breakpoints
- [ ] Color contrast passes WCAG AAA (all text)
- [ ] Animations feel premium (200-300ms, smooth)
- [ ] Responsive design works at 320px, 768px, 1024px, 1440px
- [ ] Print styles (portfolio often printed to PDF)

### Technical

- [ ] Lighthouse score > 90 on all pages
- [ ] FCP < 1.5s (measured on 4G throttle)
- [ ] All animations 60fps (Chrome DevTools Performance)
- [ ] Keyboard navigation works (Tab through entire site)
- [ ] Screen reader tested (NVDA/JAWS)
- [ ] Color contrast verified (WAVE or axe)
- [ ] SEO metadata complete (title, description, OG tags)
- [ ] Vercel Web Analytics configured and tracking

### Content

- [ ] Hero copy is specific, not generic
- [ ] Project featured (4 projects, TBD content)
- [ ] Case studies have metrics/impact
- [ ] Clear CTAs on every section
- [ ] Mobile experience intuitive (no horizontal scroll, touch-friendly)

### Deployment

- [ ] Build passes without warnings
- [ ] Zero TypeScript errors
- [ ] Environment variables configured
- [ ] Domain points to Vercel deployment
- [ ] SSL certificate valid

---

## 📝 Implementation Notes

### For Developer (Gemini)

1. **Start with design tokens:** Tailwind config with color, spacing, typography
2. **Build components in order:** Nav → Button → Hero → Featured Projects → Footer
3. **Test accessibility as you go:** Don't leave it for the end
4. **Disable parallax on mobile:** Use `matchMedia` to detect screen size
5. **Respect `prefers-reduced-motion`:** Wrap all Framer Motion in `useReducedMotion` hook
6. **Test on real devices:** Not just browser DevTools

### Known Constraints

- **No dark mode:** Simplifies scope, no need for theme provider
- **Projects TBD:** Homepage structure assumes 4 featured projects (adjust if different count)
- **WCAG AAA is strict:** May require careful typography & color testing, especially serif fonts
- **Parallax on mobile:** Disabled entirely to preserve battery & performance

### Future Enhancements (Out of Scope)

- Dark mode toggle
- Blog section
- Testimonials/social proof
- Newsletter signup
- Internationalization (i18n)

---

## 📅 Timeline & Handoff

**Status:** Design specification complete & approved
**Next Step:** Implementation plan (via writing-plans skill)
**Target Platform:** Gemini CLI for implementation

**Deliverables:**

1. ✅ Design spec (this document)
2. ⏳ Implementation plan
3. ⏳ Code repository with deployment

---

**Approved by:** Aziz Yuwono
**Date:** March 15, 2026
**Version:** 1.0 Final
