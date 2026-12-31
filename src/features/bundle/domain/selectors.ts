import type { Cents } from '@/lib/money'
import { getBundleUnitPrices } from './pricing'
import type { BundleCatalog, CategoryId, Product, Quantities, Step, Variant } from './types'

export interface ReviewLine {
  key: string
  product: Product
  /** Set only when two or more colors of the same product are selected. */
  variantLabel?: string
  image: string
  quantity: number
  total: Cents
  compareAtTotal?: Cents
}

export interface ReviewGroup {
  id: CategoryId
  label: string
  lines: ReviewLine[]
}

export interface Totals {
  total: Cents
  compareAtTotal: Cents
  savings: Cents
}

export function getLineKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}:${variantId}` : productId
}

/** Every line key a product can have: one per color, or just one. */
export function getProductLineKeys(product: Product): string[] {
  if (!product.variants) return [getLineKey(product.id)]
  return product.variants.map((variant) => getLineKey(product.id, variant.id))
}

/** The color the card is editing: the picked one, or else the first. */
export function getActiveVariant(product: Product, pickedVariantId?: string): Variant | undefined {
  return product.variants?.find((variant) => variant.id === pickedVariantId) ?? product.variants?.[0]
}

/** A product counts as selected when any of its colors has a quantity. */
export function isProductSelected(product: Product, quantities: Quantities): boolean {
  return getProductLineKeys(product).some((key) => (quantities[key] ?? 0) > 0)
}

/** Distinct products, so two colors of one camera count once. */
export function countSelectedProducts(step: Step, quantities: Quantities): number {
  return step.products.filter((product) => isProductSelected(product, quantities)).length
}

function getProductLines(product: Product, quantities: Quantities): ReviewLine[] {
  const { price, compareAtPrice } = getBundleUnitPrices(product)
  const options = product.variants ?? [undefined]

  const lines = options.flatMap((variant): ReviewLine[] => {
    const key = getLineKey(product.id, variant?.id)
    const quantity = quantities[key] ?? 0
    if (quantity <= 0) return []
    return [
      {
        key,
        product,
        variantLabel: variant?.label,
        image: variant?.thumbnail ?? product.image,
        quantity,
        total: price * quantity,
        compareAtTotal: compareAtPrice === undefined ? undefined : compareAtPrice * quantity,
      },
    ]
  })

  return lines.length > 1 ? lines : lines.map((line) => ({ ...line, variantLabel: undefined }))
}

/** Selected lines grouped under the review headings. Empty groups are left out. */
export function getReviewGroups(catalog: BundleCatalog, quantities: Quantities): ReviewGroup[] {
  const products = catalog.steps.flatMap((step) => step.products)
  return catalog.categories
    .map((category) => ({
      ...category,
      lines: products
        .filter((product) => product.category === category.id)
        .flatMap((product) => getProductLines(product, quantities)),
    }))
    .filter((group) => group.lines.length > 0)
}

export function getTotals(groups: ReviewGroup[]): Totals {
  const lines = groups.flatMap((group) => group.lines)
  const total = lines.reduce((sum, line) => sum + line.total, 0)
  const compareAtTotal = lines.reduce((sum, line) => sum + (line.compareAtTotal ?? line.total), 0)
  return { total, compareAtTotal, savings: compareAtTotal - total }
}
