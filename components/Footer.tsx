import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl py-12 container-px">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
            <span className="text-2xl">🚀</span>
            My Product
          </Link>
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/features" className="text-sm text-gray-600 hover:text-brand-600">Features</Link>
            <Link href="/pricing" className="text-sm text-gray-600 hover:text-brand-600">Pricing</Link>
            <Link href="/faq" className="text-sm text-gray-600 hover:text-brand-600">FAQ</Link>
            <Link href="/testimonials" className="text-sm text-gray-600 hover:text-brand-600">Testimonials</Link>
          </nav>
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} My Product. All rights reserved.
        </p>
      </div>
    </footer>
  )
}