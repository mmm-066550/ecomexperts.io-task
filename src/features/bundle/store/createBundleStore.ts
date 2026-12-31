import { createStore } from 'zustand'
import { updateQuantity } from '../domain/quantities'
import { getLineKey } from '../domain/selectors'
import type { BundleCatalog, Quantities, StepId } from '../domain/types'
import { deleteSavedSystem, saveSystem, type SavedSystem } from '../services/savedSystem'

export interface BundleState {
  catalog: BundleCatalog
  quantities: Quantities
  /** The color picked on each product card, by product id. Missing until one is picked. */
  activeVariants: Record<string, string>
  openStepId: StepId | null
  setQuantity: (lineKey: string, quantity: number) => void
  selectVariant: (productId: string, variantId: string) => void
  toggleStep: (stepId: StepId) => void
  /** Saves the system in the browser. Returns false if that isn't possible. */
  save: () => boolean
  /** Goes back to the default system and deletes the saved one. */
  startOver: () => void
}

export type BundleStore = ReturnType<typeof createBundleStore>

/** Colors that are already in the system start as the picked ones. */
function getStartingVariants(catalog: BundleCatalog, quantities: Quantities) {
  const active: Record<string, string> = {}
  for (const product of catalog.steps.flatMap((step) => step.products)) {
    const chosen = product.variants?.find(
      (variant) => (quantities[getLineKey(product.id, variant.id)] ?? 0) > 0,
    )
    if (chosen) active[product.id] = chosen.id
  }
  return active
}

/** Starts from the saved system when there is one, or else from the catalog's initial state. */
export function createBundleStore(catalog: BundleCatalog, saved?: SavedSystem) {
  const { quantities, openStepId } = saved ?? catalog.initialState

  return createStore<BundleState>()((set, get) => ({
    catalog,
    quantities,
    activeVariants: saved?.activeVariants ?? getStartingVariants(catalog, quantities),
    openStepId,

    setQuantity: (lineKey, quantity) =>
      set((state) => ({
        quantities: updateQuantity(state.catalog, state.quantities, lineKey, quantity),
      })),

    selectVariant: (productId, variantId) =>
      set((state) => ({ activeVariants: { ...state.activeVariants, [productId]: variantId } })),

    toggleStep: (stepId) =>
      set((state) => ({ openStepId: state.openStepId === stepId ? null : stepId })),

    save: () => saveSystem(get()),

    startOver: () => {
      deleteSavedSystem()
      const initial = catalog.initialState
      set({ ...initial, activeVariants: getStartingVariants(catalog, initial.quantities) })
    },
  }))
}
