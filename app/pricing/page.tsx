import SectionHeading from '@/components/SectionHeading'
import PricingCard from '@/components/PricingCard'
import { getPricingTiers } from '@/lib/cosmic'

export const metadata = {
  title: 'Pricing — My Product',
  description: 'Simple, transparent pricing for teams of all sizes.',
}

export default async function PricingPage() {
  const tiers = await getPricingTiers()

  return (
    <div className="mx-auto max-w-7xl py-20 container-px">
      <SectionHeading
        eyebrow="Pricing"
        title="Plans that scale with you"
        subtitle="Start free, upgrade when you're ready. No surprises."
      />

      {tiers.length > 0 ? (
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No pricing tiers available yet.</p>
      )}
    </div>
  )
}