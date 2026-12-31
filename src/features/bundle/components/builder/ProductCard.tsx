import { Badge } from '@/components/ui/Badge'
import { Price } from '@/components/ui/Price'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { getActiveVariant, getLineKey, isProductSelected } from '../../domain/selectors'
import type { Product, Step } from '../../domain/types'
import { useBundleStore } from '../../store/useBundleStore'
import { ColorPicker } from './ColorPicker'
import { PlanToggle } from './PlanToggle'

interface Props {
  product: Product
  selection: Step['selection']
}

export function ProductCard({ product, selection }: Props) {
  const learnMoreUrl = useBundleStore((state) => state.catalog.learnMoreUrl)
  const pickedVariantId = useBundleStore((state) => state.activeVariants[product.id])
  const isSelected = useBundleStore((state) => isProductSelected(product, state.quantities))
  const setQuantity = useBundleStore((state) => state.setQuantity)
  const selectVariant = useBundleStore((state) => state.selectVariant)

  // The stepper always edits the active color, never the product as a whole.
  const variant = getActiveVariant(product, pickedVariantId)
  const lineKey = getLineKey(product.id, variant?.id)
  const quantity = useBundleStore((state) => state.quantities[lineKey] ?? 0)

  return (
    <article
      className={`flex h-full items-center gap-3 min-[400px]:gap-[19px] rounded-card border-2 bg-surface p-[9px] transition-colors ${isSelected ? 'border-accent/70' : 'border-transparent'}`}
    >
      {/* The minimum height keeps the badge clear of the photo. */}
      <div
        className={`relative grid w-20 shrink-0 place-items-center self-stretch min-[400px]:w-[101px] ${product.badge ? 'min-h-[137px]' : ''}`}
      >
        <img
          src={product.image}
          alt=""
          className={`aspect-square w-full object-contain dark:rounded-thumb dark:bg-white ${product.category === 'plan' ? 'p-4 min-[400px]:p-6' : ''}`}
        />
        {product.badge && (
          <div className="absolute top-0 left-0 flex">
            <Badge>{product.badge}</Badge>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="space-y-2 tracking-[0.6px]">
          <h3 className="text-base leading-none font-semibold text-heading">{product.name}</h3>
          <p className="text-xs leading-[1.3] font-medium text-heading/75">
            {product.description}{' '}
            <a
              href={learnMoreUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Learn More about ${product.name}`}
              className="whitespace-nowrap text-link underline"
            >
              Learn More
            </a>
          </p>
        </div>

        {product.variants && (
          <ColorPicker
            product={product}
            variants={product.variants}
            activeId={pickedVariantId ?? (isSelected ? variant?.id : undefined)}
            onSelect={(variantId) => selectVariant(product.id, variantId)}
          />
        )}

        <div className="flex items-center justify-between gap-2.5">
          {selection === 'single' ? (
            <PlanToggle
              name={product.name}
              isSelected={isSelected}
              onToggle={() => setQuantity(lineKey, isSelected ? 0 : 1)}
            />
          ) : (
            <QuantityStepper
              look="card"
              label={variant ? `${product.name}, ${variant.label}` : product.name}
              value={quantity}
              onChange={(value) => setQuantity(lineKey, value)}
              locked={product.required}
            />
          )}
          <Price
            look="card"
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            monthly={product.billing === 'monthly'}
          />
        </div>
      </div>
    </article>
  )
}
