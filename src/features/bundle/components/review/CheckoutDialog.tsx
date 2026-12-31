import type { Ref } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '../../domain/pricing'
import type { Cents } from '../../domain/types'

interface Props {
  ref: Ref<HTMLDialogElement>
  total: Cents
}

/** Checkout has nowhere to go in this prototype, so it only shows a confirmation. */
export function CheckoutDialog({ ref, total }: Props) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="checkout-title"
      className="m-auto w-[min(360px,calc(100%-32px))] rounded-card p-6 text-center text-body backdrop:bg-black/50"
    >
      <h2 id="checkout-title" className="text-[22px] font-semibold text-heading">
        Your system is ready
      </h2>
      <p className="mt-2 mb-5 text-sm font-medium text-heading/75">
        Your total is {formatPrice(total)}. This is a prototype, so no order was placed.
      </p>
      <form method="dialog">
        <Button look="primary" type="submit">
          Back to my system
        </Button>
      </form>
    </dialog>
  )
}
