import Link from 'next/link'
import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import FeatureCard from '@/components/FeatureCard'
import PricingCard from '@/components/PricingCard'
import FAQItem from '@/components/FAQItem'
import TestimonialCard from '@/components/TestimonialCard'
import { getFeatures, getPricingTiers, getFAQs, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [features, tiers, faqs, testimonials] = await Promise.all([
    getFeatures(),
    getPricingTiers(),
    getFAQs(),
    getTestimonials(),
  ])

  const featuredFeatures = features.slice(0, 6)
  const featuredFaqs = faqs.slice(0, 4)
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Features */}
      {featuredFeatures.length > 0 && (
        <section className="mx-auto max-w-7xl py-20 container-px">
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to succeed"
            subtitle="Powerful tools designed to help your team work smarter, not harder."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
          {features.length > 6 && (
            <div className="mt-10 text-center">
              <Link href="/features" className="font-semibold text-brand-600 hover:text-brand-700">
                View all features →
              </Link>
            </div>
          )}
        </section>
      )}

      {/* Pricing */}
      {tiers.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl container-px">
            <SectionHeading
              eyebrow="Pricing"
              title="Simple, transparent pricing"
              subtitle="Choose the plan that's right for your team. No hidden fees."
            />
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
              {tiers.map((tier) => (
                <PricingCard key={tier.id} tier={tier} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {featuredTestimonials.length > 0 && (
        <section className="mx-auto max-w-7xl py-20 container-px">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by teams everywhere"
            subtitle="Don't just take our word for it — hear from our customers."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          {testimonials.length > 3 && (
            <div className="mt-10 text-center">
              <Link href="/testimonials" className="font-semibold text-brand-600 hover:text-brand-700">
                Read more testimonials →
              </Link>
            </div>
          )}
        </section>
      )}

      {/* FAQ */}
      {featuredFaqs.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-3xl container-px">
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently asked questions"
            />
            <div className="mt-12 space-y-4">
              {featuredFaqs.map((faq) => (
                <FAQItem key={faq.id} faq={faq} />
              ))}
            </div>
            {faqs.length > 4 && (
              <div className="mt-10 text-center">
                <Link href="/faq" className="font-semibold text-brand-600 hover:text-brand-700">
                  See all FAQs →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}