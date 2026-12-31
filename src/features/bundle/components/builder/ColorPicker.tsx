import type { Product, Variant } from '../../domain/types'

interface Props {
  product: Product
  variants: Variant[]
  /** Undefined until a color is picked or added, as in the design. */
  activeId?: string
  onSelect: (variantId: string) => void
}

export function ColorPicker({ product, variants, activeId, onSelect }: Props) {
  return (
    <fieldset className="flex flex-wrap gap-1.5">
      <legend className="sr-only">Color of {product.name}</legend>
      {variants.map((variant) => (
        <label
          key={variant.id}
          className="flex h-[26px] min-w-[65px] cursor-pointer items-center justify-center rounded-chip border border-chip-border/60 bg-surface px-[3px] text-[10px] leading-none font-medium tracking-[0.6px] text-heading transition-colors hover:border-compare has-checked:border-success/60 has-checked:bg-chip-active has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-accent"
        >
          <input
            type="radio"
            name={`color-${product.id}`}
            checked={variant.id === activeId}
            onChange={() => onSelect(variant.id)}
            className="sr-only"
          />
          <img src={variant.swatch} alt="" className="size-6 object-contain dark:mr-1 dark:size-5 dark:rounded-control dark:bg-white" />
          {variant.label}
        </label>
      ))}
    </fieldset>
  )
}
