import { Builder } from './builder/Builder'
import { ReviewPanel } from './review/ReviewPanel'

export function BundlePage() {
  return (
    <main className="mx-auto max-w-[768px] md:py-12 xl:max-w-[1196px]">
      <h1 className="py-8 text-center text-[28px] font-semibold text-heading md:sr-only">
        Let’s get started!
      </h1>
      <div className="grid items-start gap-[29px] xl:grid-cols-[minmax(0,1fr)_399px]">
        <Builder />
        <ReviewPanel />
      </div>
    </main>
  )
}
