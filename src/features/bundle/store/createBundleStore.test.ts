import { beforeEach, describe, expect, test } from 'vitest'
import { getCatalog } from '../services/catalog'
import { loadSystem } from '../services/savedSystem'
import { createBundleStore, type BundleStore } from './createBundleStore'

let store: BundleStore
const quantityOf = (key: string) => store.getState().quantities[key] ?? 0

beforeEach(() => {
  store = createBundleStore(getCatalog())
})

test('starts with the system from the design, on step 1', () => {
  const { quantities, openStepId, activeVariants } = store.getState()
  expect(quantities).toEqual(getCatalog().initialState.quantities)
  expect(openStepId).toBe('cameras')
  expect(activeVariants).toEqual({ 'cam-v4': 'white', 'cam-pan-v3': 'white' })
})

describe('quantities', () => {
  test('each color keeps its own quantity', () => {
    const { setQuantity, selectVariant } = store.getState()
    setQuantity('cam-v4:white', 2)
    selectVariant('cam-v4', 'black')
    expect(quantityOf('cam-v4:black')).toBe(0)

    setQuantity('cam-v4:black', 3)
    expect(quantityOf('cam-v4:white')).toBe(2)
    expect(quantityOf('cam-v4:black')).toBe(3)
  })

  test('never go below zero, and zero removes the line', () => {
    store.getState().setQuantity('cam-v4:white', -1)
    expect(store.getState().quantities).not.toHaveProperty('cam-v4:white')
  })

  test('a required product cannot be changed', () => {
    store.getState().setQuantity('sense-hub', 0)
    store.getState().setQuantity('sense-hub', 5)
    expect(quantityOf('sense-hub')).toBe(1)
  })

  test('unknown lines are ignored', () => {
    const before = store.getState().quantities
    store.getState().setQuantity('cam-v4', 4)
    store.getState().setQuantity('nope', 1)
    expect(store.getState().quantities).toBe(before)
  })

  test('changes never leak into the catalog', () => {
    store.getState().setQuantity('cam-v4:white', 9)
    expect(getCatalog().initialState.quantities['cam-v4:white']).toBe(1)
  })
})

describe('plans', () => {
  test('choosing a plan replaces the previous one', () => {
    store.getState().setQuantity('cam-plus', 1)
    expect(quantityOf('cam-plus')).toBe(1)
    expect(quantityOf('cam-unlimited')).toBe(0)
    expect(quantityOf('cam-v4:white')).toBe(1)
  })

  test('setting an unselected plan to zero keeps the active plan', () => {
    store.getState().setQuantity('cam-plus', 0)
    expect(quantityOf('cam-unlimited')).toBe(1)
  })

  test('a plan is limited to one, and can be removed', () => {
    store.getState().setQuantity('cam-unlimited', 3)
    expect(quantityOf('cam-unlimited')).toBe(1)
    store.getState().setQuantity('cam-unlimited', 0)
    expect(quantityOf('cam-unlimited')).toBe(0)
  })
})

test('starting over restores the default system and deletes the saved one', () => {
  const { setQuantity, selectVariant, toggleStep, save, startOver } = store.getState()
  setQuantity('cam-v4:white', 5)
  selectVariant('cam-v4', 'black')
  toggleStep('plan')
  save()
  startOver()

  expect(store.getState()).toMatchObject({
    quantities: getCatalog().initialState.quantities,
    activeVariants: { 'cam-v4': 'white', 'cam-pan-v3': 'white' },
    openStepId: 'cameras',
  })
  expect(loadSystem(getCatalog())).toBeUndefined()
})

test('only one step is open, and toggling the open step closes it', () => {
  store.getState().toggleStep('plan')
  expect(store.getState().openStepId).toBe('plan')
  store.getState().toggleStep('plan')
  expect(store.getState().openStepId).toBeNull()
})
