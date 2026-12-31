import { useState } from 'react'
import { Badge } from './components/ui/Badge'
import { Button } from './components/ui/Button'
import { Price } from './components/ui/Price'
import { QuantityStepper } from './components/ui/QuantityStepper'

// Temporary preview of the shared UI pieces. Replaced once the builder starts.
export default function App() {
  const [quantity, setQuantity] = useState(1)

  return (
    <main className="mx-auto max-w-xl space-y-6 p-8">
      <h1 className="text-[22px] font-semibold tracking-[0.6px] text-heading">Bundle Builder</h1>

      <section className="flex items-center justify-between rounded-card border border-divider p-5">
        <Badge>Save 22%</Badge>
        <QuantityStepper label="card example" look="card" value={quantity} onChange={setQuantity} />
        <Price look="card" price={2798} compareAtPrice={3598} />
      </section>

      <section className="space-y-3 rounded-card bg-panel p-5">
        <div className="flex items-center justify-between">
          Same quantity
          <QuantityStepper label="review example" look="review" value={quantity} onChange={setQuantity} />
          <Price look="review" price={2798 * quantity} compareAtPrice={3598 * quantity} />
        </div>
        <div className="flex items-center justify-between">
          Locked
          <QuantityStepper label="locked example" look="review" value={1} onChange={() => {}} locked />
          <Price look="review" price={0} compareAtPrice={2992} />
        </div>
        <Button look="primary">Checkout</Button>
      </section>

      <Button look="outline">Next: Choose your plan</Button>
    </main>
  )
}
