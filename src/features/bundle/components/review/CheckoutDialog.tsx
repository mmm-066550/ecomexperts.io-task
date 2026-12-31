import type { Ref } from 'react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { formatPrice, type Cents } from '@/lib/money'

interface Props {
  ref: Ref<HTMLDialogElement>
  total: Cents
}

/** Checkout has nowhere to go in this prototype, so it only shows a confirmation. */
export function CheckoutDialog({ ref, total }: Props) {
  return (
    <Dialog
      ref={ref}
      id="checkout-title"
      title="Your system is ready"
      text={`Your total is ${formatPrice(total)}. This is a prototype, so no order was placed.`}
    >
      <Button look="primary" type="submit">
        Back to my system
      </Button>
    </Dialog>
  )
}
