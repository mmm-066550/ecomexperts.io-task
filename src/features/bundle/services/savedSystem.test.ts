import { afterEach, describe, expect, test, vi } from 'vitest'
import { getCatalog } from './catalog'
import { loadSystem, saveSystem, type SavedSystem } from './savedSystem'

const KEY = 'bundle-builder:system'
const catalog = getCatalog()
const system: SavedSystem = {
  quantities: { 'cam-v4:white': 2, 'cam-v4:black': 1, 'sense-hub': 1, 'cam-plus': 1 },
  activeVariants: { 'cam-v4': 'black' },
  openStepId: 'sensors',
}
const store = (data: unknown) => localStorage.setItem(KEY, JSON.stringify(data))

afterEach(() => vi.restoreAllMocks())

test('restores exactly what was saved', () => {
  expect(saveSystem(system)).toBe(true)
  expect(loadSystem(catalog)).toEqual(system)
})

test('keeps every step closed if it was saved that way', () => {
  saveSystem({ ...system, openStepId: null })
  expect(loadSystem(catalog)?.openStepId).toBeNull()
})

describe('unusable data is ignored', () => {
  test('nothing saved', () => {
    expect(loadSystem(catalog)).toBeUndefined()
  })

  test('broken JSON', () => {
    localStorage.setItem(KEY, '{oops')
    expect(loadSystem(catalog)).toBeUndefined()
  })

  test('another version, or the wrong shape', () => {
    for (const data of [{ ...system, version: 0 }, { version: 1 }, { version: 1, quantities: [] }, 'x']) {
      store(data)
      expect(loadSystem(catalog)).toBeUndefined()
    }
  })
})

test('bad entries are dropped, and good ones are kept', () => {
  store({
    version: 1,
    quantities: {
      'cam-v4:white': 3,
      'cam-v4:pink': 2,
      'removed-product': 1,
      'solar-panel': -4,
      'sense-keypad': 'two',
      'sense-hub': 9,
      'cam-plus': 1,
      'cam-unlimited': 1,
    },
    activeVariants: { 'cam-v4': 'pink', 'cam-pan-v3': 'black' },
    openStepId: 'nope',
  })
  expect(loadSystem(catalog)).toEqual({
    quantities: { 'cam-v4:white': 3, 'sense-hub': 1, 'cam-unlimited': 1 },
    activeVariants: { 'cam-pan-v3': 'black' },
    openStepId: 'cameras',
  })
})

test('reports when the browser refuses to save', () => {
  vi.stubGlobal('localStorage', {
    setItem: () => {
      throw new Error('full')
    },
  })
  expect(saveSystem(system)).toBe(false)
  vi.unstubAllGlobals()
})
