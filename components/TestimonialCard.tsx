import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const customerName = getMetafieldValue(testimonial.metadata?.customer_name) || testimonial.title
  const jobTitle = getMetafieldValue(testimonial.metadata?.job_title)
  const company = getMetafieldValue(testimonial.metadata?.company)
  const photo = testimonial.metadata?.photo
  const ratingRaw = testimonial.metadata?.rating
  const rating = typeof ratingRaw === 'number' ? ratingRaw : 0

  return (
    <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex text-yellow-400">
        {Array.from({ length: 5 }, (_, index) => (
          <svg
            key={index}
            className={`h-5 w-5 ${index < rating ? 'text-yellow-400' : 'text-gray-200'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>

      {quote && <p className="mt-4 flex-1 text-base leading-relaxed text-gray-700">&ldquo;{quote}&rdquo;</p>}

      <div className="mt-6 flex items-center gap-3">
        {photo && photo.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={customerName}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
            {customerName.charAt(0)}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-gray-900">{customerName}</p>
          {(jobTitle || company) && (
            <p className="text-xs text-gray-500">
              {jobTitle}
              {jobTitle && company ? ', ' : ''}
              {company}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}