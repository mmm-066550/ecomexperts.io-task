import data from '@/data/bundle.json'
import type { BundleCatalog } from '../domain/types'

/** The only place that knows where the catalog comes from. An API could replace the file here. */
export function getCatalog(): BundleCatalog {
  return data as BundleCatalog
}
