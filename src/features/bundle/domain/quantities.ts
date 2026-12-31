import { getProductLineKeys } from './selectors'
import type { BundleCatalog, Quantities } from './types'

/**
 * Returns the quantities after changing one line. Returns the same object when the
 * change isn't allowed: the line is unknown, or the product is required.
 */
export function updateQuantity(
  catalog: BundleCatalog,
  quantities: Quantities,
  key: string,
  quantity: number,
): Quantities {
  for (const step of catalog.steps) {
    const product = step.products.find((item) => getProductLineKeys(item).includes(key))
    if (!product) continue
    if (product.required) return quantities

    const next = { ...quantities }
    const amount = Math.max(0, Math.trunc(quantity))
    if (amount === 0) {
      delete next[key]
    } else if (step.selection === 'single') {
      for (const other of step.products.flatMap(getProductLineKeys)) delete next[other]
      next[key] = 1
    } else {
      next[key] = amount
    }
    return next
  }
  return quantities
}
