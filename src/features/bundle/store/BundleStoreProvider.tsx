import { useState, type ReactNode } from 'react'
import type { BundleCatalog } from '../domain/types'
import { loadSystem } from '../services/savedSystem'
import { BundleStoreContext } from './useBundleStore'
import { createBundleStore } from './createBundleStore'

interface Props {
  catalog: BundleCatalog
  children: ReactNode
}

export function BundleStoreProvider({ catalog, children }: Props) {
  const [store] = useState(() => createBundleStore(catalog, loadSystem(catalog)))
  return <BundleStoreContext value={store}>{children}</BundleStoreContext>
}
