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
