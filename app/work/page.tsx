import type { Metadata } from 'next'
import { projects } from '@/lib/projects'
import Link from 'next/link'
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
                  <div className="flex items-start gap-4 md:gap-8 cursor-pointer">
                    <span className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-light text-text-muted flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary group-hover:text-accent transition-colors duration-200 mb-2">
                        {project.title}
                      </h2>
                      <div className="flex flex-col md:flex-row gap-2 md:gap-4 mb-4 text-text-secondary font-sans text-sm">
                        <span>{project.role}</span>
                        <span className="hidden md:inline">&bull;</span>
                        <span>{project.year}</span>
                      </div>
                      <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary line-clamp-2 md:line-clamp-none">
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
