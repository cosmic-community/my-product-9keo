import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Testimonials — My Product',
  description: 'See what our customers have to say about My Product.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="mx-auto max-w-7xl py-20 container-px">
      <SectionHeading
        eyebrow="Testimonials"
        title="What our customers say"
        subtitle="Trusted by teams around the world to get work done."
      />

      {testimonials.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No testimonials available yet.</p>
      )}
    </div>
  )
}