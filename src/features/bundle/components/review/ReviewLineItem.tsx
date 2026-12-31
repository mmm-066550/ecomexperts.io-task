import { Price } from '@/components/ui/Price'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import type { ReviewLine } from '../../domain/selectors'
import { useBundleStore } from '../../store/useBundleStore'
import { REVIEW_TITLE_ID } from './reviewIds'
import { ReviewRow } from './ReviewRow'

export function ReviewLineItem({ line }: { line: ReviewLine }) {
  const setQuantity = useBundleStore((state) => state.setQuantity)
  const { product, variantLabel } = line
  const name = variantLabel ? `${product.name}, ${variantLabel}` : product.name

  function changeQuantity(quantity: number) {
    // At zero this line disappears, so keep keyboard focus inside the panel.
    if (quantity === 0) {
      document.getElementById(REVIEW_TITLE_ID)?.focus({ preventScroll: true })
    }
    setQuantity(line.key, quantity)
  }

  const price = (
    <Price
      look="review"
      price={line.total}
      compareAtPrice={line.compareAtTotal}
      monthly={product.billing === 'monthly'}
    />
  )

  if (product.category === 'plan') {
    const [firstWord, ...otherWords] = product.name.split(' ')
    return (
      <div className="flex items-start justify-between gap-4">
        <span className="flex items-center gap-[3px] text-sm leading-none md:text-base font-bold text-body">
          <img src={line.image} alt="" />
          <span>
            {firstWord} <span className="text-accent">{otherWords.join(' ')}</span>
          </span>
        </span>
        {price}
      </div>
    )
  }

  return (
    <ReviewRow
      image={line.image}
      // Sensor photos fill their frame, so the design insets them a little.
      imageClassName={product.category === 'sensors' ? 'p-1' : ''}
      name={name}
      stepper={
        <QuantityStepper
          look="review"
          label={name}
          value={line.quantity}
          onChange={changeQuantity}
          locked={product.required}
        />
      }
      price={price}
    />
  )
}
