import type { Metadata } from 'next'
import { projects, projectDetails } from '@/lib/projects'
import { CaseStudyHero } from '@/components/case-study/hero'
import { MetadataGrid } from '@/components/case-study/metadata-grid'
import { CaseStudySections } from '@/components/case-study/sections'
import { Footer } from '@/components/ui/footer'
import Link from 'next/link'

// We handle params directly via Next.js 15+ async params requirements
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const project = projects.find((p) => p.slug === resolvedParams.slug)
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

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const project = projects.find((p) => p.slug === resolvedParams.slug)
  const caseStudy = projectDetails[resolvedParams.slug]

  if (!project || !caseStudy) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="font-serif text-2xl font-bold">Project not found</h1>
      </main>
    )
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
                  {nextProject.title} &rarr;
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
