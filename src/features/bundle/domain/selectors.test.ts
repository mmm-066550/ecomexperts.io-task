import { describe, expect, test } from 'vitest'
import data from '@/data/bundle.json'
import { countSelectedProducts, getReviewGroups, getTotals } from './selectors'
import type { BundleCatalog, Quantities } from './types'

const catalog = data as BundleCatalog
const cameras = catalog.steps[0]
const initial = catalog.initialState.quantities

/** Readable view of the review panel: "name / color x quantity = cents". */
function describeLines(quantities: Quantities) {
  return getReviewGroups(catalog, quantities).flatMap((group) =>
    group.lines.map((line) => {
      const color = line.variantLabel ? ` / ${line.variantLabel}` : ''
      return `${line.product.name}${color} x${line.quantity} = ${line.total}`
    }),
  )
}

describe('initial system', () => {
  test('shows the same groups and lines as the design', () => {
    expect(getReviewGroups(catalog, initial).map((group) => group.label)).toEqual([
      'Cameras',
      'Sensors',
      'Accessories',
      'Plan',
    ])
    expect(describeLines(initial)).toEqual([
      'Wyze Cam v4 x1 = 2798',
      'Wyze Cam Pan v3 x2 = 4798',
      'Wyze Sense Motion Sensor x2 = 5998',
      'Wyze Sense Hub (Required) x1 = 0',
      'Wyze MicroSD Card (256GB) x2 = 4196',
      'Cam Unlimited x1 = 999',
    ])
  })

  test('has the same totals as the design', () => {
    expect(getTotals(getReviewGroups(catalog, initial))).toEqual({
      total: 18789,
      compareAtTotal: 23881,
      savings: 5092,
    })
  })

  test('has the same selected counts as the design', () => {
    expect(catalog.steps.map((step) => countSelectedProducts(step, initial))).toEqual([2, 1, 2, 1])
  })
})

describe('colors', () => {
  const twoColors = { 'cam-v4:white': 2, 'cam-v4:black': 1 }

  test('each color gets its own named line and image', () => {
    expect(describeLines(twoColors)).toEqual([
      'Wyze Cam v4 / White x2 = 5596',
      'Wyze Cam v4 / Black x1 = 2798',
    ])
    const [group] = getReviewGroups(catalog, twoColors)
    expect(group.lines[0].image).not.toBe(group.lines[1].image)
  })

  test('two colors of one product count as one selected product', () => {
    expect(countSelectedProducts(cameras, twoColors)).toBe(1)
  })
})

test('lines at zero disappear, along with their empty group', () => {
  expect(getReviewGroups(catalog, { 'cam-v4:white': 0 })).toEqual([])
  expect(getTotals([])).toEqual({ total: 0, compareAtTotal: 0, savings: 0 })
})

test('a product without a compare-at price adds no savings', () => {
  const groups = getReviewGroups(catalog, { 'duo-cam-doorbell': 2 })
  expect(groups[0].lines[0].compareAtTotal).toBeUndefined()
  expect(getTotals(groups)).toEqual({ total: 13996, compareAtTotal: 13996, savings: 0 })
})
