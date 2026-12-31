import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/money'
import { getMonthlyPayment } from '../../domain/pricing'
import type { Totals } from '../../domain/selectors'
import { useBundleStore } from '../../store/useBundleStore'
import { CheckoutDialog } from './CheckoutDialog'
import { SaveSystemButton } from './SaveSystemButton'
import { StartOverButton } from './StartOverButton'

export function ReviewSummary({ total, compareAtTotal, savings }: Totals) {
  const { financing, guarantee } = useBundleStore((state) => state.catalog)
  const checkoutDialog = useRef<HTMLDialogElement>(null)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 lg:max-xl:gap-y-4">
        <img src={guarantee.image} alt={guarantee.imageAlt} className="size-[78px] lg:max-xl:size-[131px]" />
        <div className="hidden min-w-0 flex-1 tracking-[0.6px] text-heading lg:max-xl:block">
          <p className="font-semibold">{guarantee.title}</p>
          <p className="mt-3 leading-5">{guarantee.description}</p>
        </div>
        <div className="flex flex-col items-end gap-2 lg:max-xl:w-full lg:max-xl:flex-row lg:max-xl:items-center lg:max-xl:justify-between">
          {total > 0 && (
            <span className="rounded-tag bg-brand px-2 py-[3px] text-xs leading-3 font-medium tracking-[-0.05em] text-white">
              as low as {formatPrice(getMonthlyPayment(total, financing))}/mo
            </span>
          )}
          <div className="flex items-baseline gap-2">
            {savings > 0 && (
              <s className="text-lg leading-5 font-medium text-compare">
                <span className="sr-only">Was </span>
                {formatPrice(compareAtTotal)}
              </s>
            )}
            {/* A new key restarts the animation whenever the total changes. */}
            <strong key={total} className="animate-pop text-2xl leading-8 font-bold text-accent">
              <span className="sr-only">Total </span>
              {formatPrice(total)}
            </strong>
          </div>
        </div>
      </div>

      {savings > 0 && (
        <p className="mt-3.5 text-center text-xs leading-none font-semibold text-success">
          Congrats! You’re saving {formatPrice(savings)} on your security bundle!
        </p>
      )}
      <Button look="primary" className="mt-1" onClick={() => checkoutDialog.current?.showModal()}>
        Checkout
      </Button>
      <SaveSystemButton />
      <StartOverButton />
      <CheckoutDialog ref={checkoutDialog} total={total} />
    </div>
  )
}
