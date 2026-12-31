import { createContext, use } from 'react'
import { useStore } from 'zustand'
import type { BundleState, BundleStore } from './createBundleStore'

export const BundleStoreContext = createContext<BundleStore | null>(null)

/** Reads part of the store. The component re-renders only when that part changes. */
export function useBundleStore<T>(selector: (state: BundleState) => T): T {
  const store = use(BundleStoreContext)
  if (!store) throw new Error('useBundleStore must be used inside BundleStoreProvider')
  return useStore(store, selector)
}
