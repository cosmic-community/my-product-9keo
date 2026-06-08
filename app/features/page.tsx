import SectionHeading from '@/components/SectionHeading'
import FeatureCard from '@/components/FeatureCard'
import { getFeatures } from '@/lib/cosmic'

export const metadata = {
  title: 'Features — My Product',
  description: 'Explore all the powerful features My Product has to offer.',
}

export default async function FeaturesPage() {
  const features = await getFeatures()

  return (
    <div className="mx-auto max-w-7xl py-20 container-px">
      <SectionHeading
        eyebrow="Features"
        title="Powerful features for every team"
        subtitle="Discover everything My Product can do to accelerate your workflow."
      />

      {features.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No features available yet.</p>
      )}
    </div>
  )
}