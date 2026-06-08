import { PricingTier } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PricingCardProps {
  tier: PricingTier
}

export default function PricingCard({ tier }: PricingCardProps) {
  const planName = getMetafieldValue(tier.metadata?.plan_name) || tier.title
  const price = getMetafieldValue(tier.metadata?.price)
  const billingPeriod = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const includedFeaturesRaw = getMetafieldValue(tier.metadata?.included_features)
  const mostPopular = tier.metadata?.most_popular === true
  const buttonLabel = getMetafieldValue(tier.metadata?.button_label) || 'Choose plan'

  const features = includedFeaturesRaw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 ${
        mostPopular
          ? 'border-brand-500 bg-white shadow-xl ring-2 ring-brand-500'
          : 'border-gray-200 bg-white shadow-sm'
      }`}
    >
      {mostPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-gray-900">{planName}</h3>
      {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-gray-900">{price}</span>
        {billingPeriod && <span className="text-sm text-gray-500">/{billingPeriod}</span>}
      </div>

      {features.length > 0 && (
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
              <svg
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {feat}
            </li>
          ))}
        </ul>
      )}

      <button
        className={`mt-8 w-full rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
          mostPopular
            ? 'bg-brand-600 text-white hover:bg-brand-700'
            : 'border border-gray-300 bg-white text-gray-800 hover:border-brand-400 hover:text-brand-600'
        }`}
      >
        {buttonLabel}
      </button>
    </div>
  )
}