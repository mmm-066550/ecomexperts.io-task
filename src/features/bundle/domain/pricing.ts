import type { Cents } from '@/lib/money'
import type { BundleCatalog, Product } from './types'

/** Unit prices in the review panel, where a bundle price wins over the card price. */
export function getBundleUnitPrices(product: Product): { price: Cents; compareAtPrice?: Cents } {
  return {
    price: product.bundlePrice ?? product.price,
    compareAtPrice: product.bundleCompareAtPrice ?? product.compareAtPrice,
  }
}

/** Scales the example payment from the design to the current total. */
export function getMonthlyPayment(total: Cents, financing: BundleCatalog['financing']): Cents {
  return Math.round((total * financing.exampleMonthly) / financing.exampleTotal)
}
