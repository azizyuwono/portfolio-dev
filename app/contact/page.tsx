'use client'

import { FormEvent, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/ui/footer'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    // const formData = new FormData(e.currentTarget)
    // const data = {
    //   name: formData.get('name'),
    //   email: formData.get('email'),
    //   message: formData.get('message'),
    // }

    try {
      // Replace with your actual form submission endpoint or logic
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // })
      
      // Simulating network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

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
      <title>Contact - Aziz Yuwono</title>
      <meta name="description" content="Get in touch with me for projects, collaborations, or inquiries." />
      <main className="pt-20 md:pt-28">
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-container mx-auto max-w-3xl">
            <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-text-primary mb-6 md:mb-8">
              Get In Touch
            </h1>
            <p className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-text-secondary mb-12 md:mb-16">
              Whether you have a project idea, want to collaborate, or simply want to say hello—I&apos;d love to hear from you.
            </p>

            {isSuccess ? (
              <div className="bg-bg-secondary border border-border-light rounded-sm p-8 text-center">
                <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-4">
                  Thank You!
                </h2>
                <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary">
                  I&apos;ve received your message and will get back to you shortly.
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
