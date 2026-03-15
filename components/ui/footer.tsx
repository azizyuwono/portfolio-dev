// components/ui/footer.tsx
import { Button } from './button';

interface SocialLink {
  label: string;
  href: string;
}

const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/azizyuwono' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/azizyuwono' },
  { label: 'Twitter', href: 'https://twitter.com/azizyuwono' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-border-light py-16 md:py-24">
      <div className="max-w-container mx-auto px-4 md:px-8">
        {/* Contact Section */}
        <div className="mb-16 md:mb-24">
          <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-8">
            LET&apos;S WORK TOGETHER
          </h2>
          <p className="text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-8 max-w-2xl">
            Have an idea or project in mind? I&apos;d love to hear from you. Let&apos;s create something remarkable together.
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
  );
}
