import { Feature } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FeatureCardProps {
  feature: Feature
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const title = getMetafieldValue(feature.metadata?.title) || feature.title
  const description = getMetafieldValue(feature.metadata?.description)
  const icon = getMetafieldValue(feature.metadata?.icon)
  const image = feature.metadata?.image

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      {image && image.imgix_url ? (
        <img
          src={`${image.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
          alt={title}
          width={60}
          height={60}
          className="mb-4 h-14 w-14 rounded-xl object-cover"
        />
      ) : (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 text-2xl">
          {icon || '⚡'}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>}
    </div>
  )
}