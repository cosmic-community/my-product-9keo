'use client'

import { useState } from 'react'
import { FAQ } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FAQItemProps {
  faq: FAQ
}

export default function FAQItem({ faq }: FAQItemProps) {
  const [open, setOpen] = useState(false)
  const question = getMetafieldValue(faq.metadata?.question) || faq.title
  const answer = getMetafieldValue(faq.metadata?.answer)

  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-gray-900">{question}</span>
        <svg
          className={`h-5 w-5 flex-shrink-0 text-brand-600 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && answer && (
        <div className="border-t border-gray-100 px-6 py-5 text-sm leading-relaxed text-gray-600">
          {answer}
        </div>
      )}
    </div>
  )
}