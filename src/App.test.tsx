import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import App from './App'

const header = (name: RegExp) => screen.getByRole('button', { name })
const isOpen = (name: RegExp) => header(name).getAttribute('aria-expanded') === 'true'

beforeEach(() => {
  render(<App />)
})

test('step 1 is open on load, and the others are closed', () => {
  expect(isOpen(/^Choose your cameras/)).toBe(true)
  expect(isOpen(/^Choose your plan/)).toBe(false)
  expect(isOpen(/^Choose your sensors/)).toBe(false)
  expect(isOpen(/^Add extra protection/)).toBe(false)
})

test('the open step shows how many products are selected', () => {
  expect(header(/^Choose your cameras/).textContent).toContain('2 selected')
})

test('clicking a header opens that step only, and clicking again closes it', () => {
  fireEvent.click(header(/^Choose your sensors/))
  expect(isOpen(/^Choose your sensors/)).toBe(true)
  expect(isOpen(/^Choose your cameras/)).toBe(false)
  fireEvent.click(header(/^Choose your sensors/))
  expect(isOpen(/^Choose your sensors/)).toBe(false)
})

test('the Next button walks through every step, and the last step has none', () => {
  fireEvent.click(screen.getByRole('button', { name: 'Next: Choose your plan' }))
  expect(isOpen(/^Choose your plan/)).toBe(true)
  expect(document.activeElement).toBe(header(/^Choose your plan/))

  fireEvent.click(screen.getByRole('button', { name: 'Next: Choose your sensors' }))
  fireEvent.click(screen.getByRole('button', { name: 'Next: Add extra protection' }))
  expect(isOpen(/^Add extra protection/)).toBe(true)
  expect(screen.queryByRole('button', { name: /^Next/ })).toBeNull()
})
