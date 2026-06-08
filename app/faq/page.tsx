import SectionHeading from '@/components/SectionHeading'
import FAQItem from '@/components/FAQItem'
import { getFAQs, getMetafieldValue } from '@/lib/cosmic'
import { FAQ } from '@/types'

export const metadata = {
  title: 'FAQ — My Product',
  description: 'Answers to the most frequently asked questions about My Product.',
}

export default async function FAQPage() {
  const faqs = await getFAQs()

  // Group FAQs by category
  const grouped: Record<string, FAQ[]> = {}
  faqs.forEach((faq) => {
    const category = getMetafieldValue(faq.metadata?.category) || 'General'
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(faq)
  })

  const categories = Object.keys(grouped)

  return (
    <div className="mx-auto max-w-3xl py-20 container-px">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Everything you need to know about My Product."
      />

      {faqs.length > 0 ? (
        <div className="mt-12 space-y-12">
          {categories.map((category) => {
            const items = grouped[category]
            if (!items || items.length === 0) {
              return null
            }
            return (
              <div key={category}>
                <h3 className="mb-4 text-lg font-bold text-gray-900">{category}</h3>
                <div className="space-y-4">
                  {items.map((faq) => (
                    <FAQItem key={faq.id} faq={faq} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No FAQs available yet.</p>
      )}
    </div>
  )
}