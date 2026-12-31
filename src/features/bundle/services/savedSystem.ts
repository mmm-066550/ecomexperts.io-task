import { updateQuantity } from '../domain/quantities'
import type { BundleCatalog, Quantities, StepId } from '../domain/types'

const STORAGE_KEY = 'bundle-builder:system'
/** Raise this when the saved shape changes. Older saves are then ignored. */
const VERSION = 1

export interface SavedSystem {
  quantities: Quantities
  activeVariants: Record<string, string>
  openStepId: StepId | null
}

/** Returns false when the browser blocks storage or it is full. */
export function saveSystem({ quantities, activeVariants, openStepId }: SavedSystem): boolean {
  try {
    const data = { version: VERSION, quantities, activeVariants, openStepId }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function deleteSavedSystem(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage is blocked, so there is nothing saved to delete.
  }
}

/** Returns undefined when nothing usable is saved, so the app starts with the default system. */
export function loadSystem(catalog: BundleCatalog): SavedSystem | undefined {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (!isRecord(data) || data.version !== VERSION || !isRecord(data.quantities)) return undefined
    return {
      quantities: cleanQuantities(catalog, data.quantities),
      activeVariants: cleanVariants(catalog, data.activeVariants),
      openStepId: cleanOpenStep(catalog, data.openStepId),
    }
  } catch {
    return undefined
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Rebuilds the quantities through the normal rules, so removed products can't come back. */
function cleanQuantities(catalog: BundleCatalog, saved: Record<string, unknown>): Quantities {
  const required = catalog.steps
    .flatMap((step) => step.products)
    .filter((product) => product.required)
    .map((product) => [product.id, catalog.initialState.quantities[product.id] ?? 1])

  let quantities: Quantities = Object.fromEntries(required)
  for (const [key, quantity] of Object.entries(saved)) {
    if (typeof quantity !== 'number' || !Number.isSafeInteger(quantity)) continue
    quantities = updateQuantity(catalog, quantities, key, quantity)
  }
  return quantities
}

function cleanVariants(catalog: BundleCatalog, saved: unknown): Record<string, string> {
  if (!isRecord(saved)) return {}
  const variants: Record<string, string> = {}
  for (const product of catalog.steps.flatMap((step) => step.products)) {
    const variant = product.variants?.find((item) => item.id === saved[product.id])
    if (variant) variants[product.id] = variant.id
  }
  return variants
}

function cleanOpenStep(catalog: BundleCatalog, saved: unknown): StepId | null {
  if (saved === null) return null
  return catalog.steps.find((step) => step.id === saved)?.id ?? catalog.initialState.openStepId
}
