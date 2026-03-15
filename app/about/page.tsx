import type { Metadata } from 'next'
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
              I&apos;m Aziz, a full-stack developer and creative technologist passionate about building thoughtful digital experiences. With expertise spanning frontend, backend, and design, I specialize in creating products that are both beautiful and functional.
            </p>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed">
              Over the past several years, I&apos;ve worked with startups and established companies to solve complex problems through technology and design.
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
              Let&apos;s Work Together
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-8">
              Have a project or idea you&apos;d like to discuss? I&apos;d love to hear from you.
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
