import { Builder } from './builder/Builder'

export function BundlePage() {
  return (
    <main className="mx-auto max-w-[768px] md:py-12">
      <h1 className="py-8 text-center text-[28px] font-semibold text-heading md:sr-only">
        Let’s get started!
      </h1>
      <Builder />
    </main>
  )
}
