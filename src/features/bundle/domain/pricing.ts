import type { BundleCatalog, Cents, Product } from './types'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** 2798 -> "$27.98" */
export function formatPrice(cents: Cents): string {
  return dollars.format(cents / 100)
}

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
