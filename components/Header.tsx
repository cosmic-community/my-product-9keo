import Link from 'next/link'

export default function Header() {
  const links = [
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/faq', label: 'FAQ' },
    { href: '/testimonials', label: 'Testimonials' },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-4 container-px">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
          <span className="text-2xl">🚀</span>
          My Product
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-brand-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/pricing"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Get Started
        </Link>
      </div>
    </header>
  )
}