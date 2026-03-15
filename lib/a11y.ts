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
