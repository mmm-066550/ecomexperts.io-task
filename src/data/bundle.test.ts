import { expect, test } from 'vitest'
import { getProductLineKeys } from '@/features/bundle/domain/selectors'
import type { BundleCatalog } from '@/features/bundle/domain/types'
import data from './bundle.json'

const catalog = data as BundleCatalog
const products = catalog.steps.flatMap((step) => step.products)
const lineKeys = products.flatMap(getProductLineKeys)
const { quantities, openStepId } = catalog.initialState

test('product and variant ids are unique', () => {
  expect(new Set(lineKeys).size).toBe(lineKeys.length)
  expect(new Set(products.map((product) => product.id)).size).toBe(products.length)
})

test('prices are whole cents and never above the compare-at price', () => {
  for (const { name, price, compareAtPrice, bundlePrice, bundleCompareAtPrice } of products) {
    for (const amount of [price, compareAtPrice, bundlePrice, bundleCompareAtPrice]) {
      if (amount !== undefined) expect(Number.isInteger(amount) && amount >= 0, name).toBe(true)
    }
    expect(price, name).toBeLessThanOrEqual(compareAtPrice ?? price)
    expect(bundlePrice ?? 0, name).toBeLessThanOrEqual(bundleCompareAtPrice ?? bundlePrice ?? 0)
  }
})

test('every image in the data exists', () => {
  const files = Object.keys(import.meta.glob('/public/images/**/*')).map((path) =>
    path.replace('/public', ''),
  )
  const used = [
    ...catalog.steps.map((step) => step.icon),
    ...products.flatMap((product) => [
      product.image,
      ...(product.variants ?? []).flatMap((variant) => [variant.swatch, variant.thumbnail]),
    ]),
    catalog.shipping.icon,
    catalog.guarantee.image,
  ]
  expect(used.filter((image) => !files.includes(image))).toEqual([])
})

test('the initial state only uses known lines, and includes required products', () => {
  expect(Object.keys(quantities).filter((key) => !lineKeys.includes(key))).toEqual([])
  expect(openStepId).toBe('cameras')
  for (const product of products.filter((item) => item.required)) {
    expect(quantities[product.id], product.name).toBe(1)
  }
})

test('at most one plan is selected at the start', () => {
  const single = catalog.steps.filter((step) => step.selection === 'single')
  for (const step of single) {
    const selected = step.products.filter((product) => quantities[product.id] > 0)
    expect(selected.length).toBeLessThanOrEqual(1)
  }
})
