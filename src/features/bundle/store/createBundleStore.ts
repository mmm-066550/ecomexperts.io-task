import { createStore } from 'zustand'
import { updateQuantity } from '../domain/quantities'
import { getLineKey } from '../domain/selectors'
import type { BundleCatalog, Quantities, StepId } from '../domain/types'

export interface BundleState {
  catalog: BundleCatalog
  quantities: Quantities
  /** The active color of each product that has colors, by product id. */
  activeVariants: Record<string, string>
  openStepId: StepId | null
  setQuantity: (lineKey: string, quantity: number) => void
  selectVariant: (productId: string, variantId: string) => void
  toggleStep: (stepId: StepId) => void
}

export type BundleStore = ReturnType<typeof createBundleStore>

/** Starts each product on a color that is already in the system, or else its first color. */
function getStartingVariants(catalog: BundleCatalog, quantities: Quantities) {
  const active: Record<string, string> = {}
  for (const product of catalog.steps.flatMap((step) => step.products)) {
    if (!product.variants) continue
    const chosen = product.variants.find(
      (variant) => (quantities[getLineKey(product.id, variant.id)] ?? 0) > 0,
    )
    active[product.id] = (chosen ?? product.variants[0]).id
  }
  return active
}

export function createBundleStore(catalog: BundleCatalog) {
  const { quantities, openStepId } = catalog.initialState

  return createStore<BundleState>()((set) => ({
    catalog,
    quantities,
    activeVariants: getStartingVariants(catalog, quantities),
    openStepId,

    setQuantity: (lineKey, quantity) =>
      set((state) => ({
        quantities: updateQuantity(state.catalog, state.quantities, lineKey, quantity),
      })),

    selectVariant: (productId, variantId) =>
      set((state) => ({ activeVariants: { ...state.activeVariants, [productId]: variantId } })),

    toggleStep: (stepId) =>
      set((state) => ({ openStepId: state.openStepId === stepId ? null : stepId })),
  }))
}
