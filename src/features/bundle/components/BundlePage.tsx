import { Builder } from './builder/Builder'
import { ReviewPanel } from './review/ReviewPanel'

export function BundlePage() {
  return (
    <main className="mx-auto md:px-6 md:py-[49px] xl:max-w-[1196px] xl:px-0">
      <h1 className="pt-[31px] pb-5 text-center text-[32px] leading-[35px] font-bold text-heading md:sr-only">
        Let’s get started!
      </h1>
      <div className="grid items-start md:gap-[29px] xl:grid-cols-[minmax(0,1fr)_399px]">
        <Builder />
        <ReviewPanel />
      </div>
    </main>
  )
}
