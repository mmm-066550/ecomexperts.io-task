import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice, getMonthlyPayment } from '../../domain/pricing'
import type { Totals } from '../../domain/selectors'
import { useBundleStore } from '../../store/useBundleStore'
import { CheckoutDialog } from './CheckoutDialog'
import { SaveSystemButton } from './SaveSystemButton'

export function ReviewSummary({ total, compareAtTotal, savings }: Totals) {
  const { financing, guarantee } = useBundleStore((state) => state.catalog)
  const checkoutDialog = useRef<HTMLDialogElement>(null)

  return (
    <div>
      <div className="flex items-center justify-between">
        <img src={guarantee.image} alt={guarantee.imageAlt} className="size-[78px]" />
        <div className="flex flex-col items-end gap-2">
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
            <strong className="text-2xl leading-8 font-bold text-brand">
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
      <CheckoutDialog ref={checkoutDialog} total={total} />
    </div>
  )
}
