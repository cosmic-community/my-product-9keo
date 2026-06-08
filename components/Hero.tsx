import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero-gradient">
      <div className="mx-auto max-w-7xl py-20 text-center container-px sm:py-28">
        <span className="inline-flex items-center rounded-full bg-brand-100 px-4 py-1.5 text-sm font-medium text-brand-700">
          ✨ Built for modern teams
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Build, ship, and scale with{' '}
          <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
            My Product
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          The all-in-one platform that helps your team move faster. Powerful features,
          transparent pricing, and a community that loves us.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/pricing"
            className="rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Start free trial
          </Link>
          <Link
            href="/features"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 transition-colors hover:border-brand-400 hover:text-brand-600"
          >
            Explore features
          </Link>
        </div>
      </div>
    </section>
  )
}