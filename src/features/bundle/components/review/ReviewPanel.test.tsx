import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import App from '@/App'

const panel = () => within(screen.getByRole('complementary', { name: 'Your security system' }))
const card = (name: string) =>
  within(screen.getByRole('heading', { level: 3, name }).closest('article')!)
const click = (scope: ReturnType<typeof within>, name: string | RegExp) =>
  fireEvent.click(scope.getByRole('button', { name }))
const quantity = (scope: ReturnType<typeof within>, name: string) =>
  scope.getByRole('group', { name: `Quantity of ${name}` }).textContent
const total = () => panel().getByText('Total').closest('strong')?.textContent

beforeEach(() => {
  render(<App />)
})

test('loads with the totals from the design', () => {
  expect(total()).toBe('Total $187.89')
  expect(panel().getByText('as low as $19.19/mo')).toBeTruthy()
  expect(panel().getByText(/saving \$50\.92/)).toBeTruthy()
})

test('a change on the card updates the review line and the total', () => {
  click(card('Wyze Cam v4'), /^Add one/)
  expect(quantity(panel(), 'Wyze Cam v4')).toBe('2')
  expect(total()).toBe('Total $215.87')
})

test('a change in the review updates the card', () => {
  click(panel(), 'Add one Wyze Cam Pan v3')
  expect(quantity(card('Wyze Cam Pan v3'), 'Wyze Cam Pan v3, White')).toBe('3')
})

test('each color is its own line, and switching color removes nothing', () => {
  fireEvent.click(card('Wyze Cam v4').getByLabelText('Black'))
  expect(quantity(panel(), 'Wyze Cam v4')).toBe('1')
  click(card('Wyze Cam v4'), /^Add one/)
  expect(quantity(panel(), 'Wyze Cam v4, White')).toBe('1')
  expect(quantity(panel(), 'Wyze Cam v4, Black')).toBe('1')
})

test('taking a line to zero removes it and unselects its card', () => {
  click(panel(), 'Remove one Wyze Cam v4')
  expect(panel().queryByText('Wyze Cam v4')).toBeNull()
  expect(document.activeElement).toBe(panel().getByRole('heading', { level: 2 }))
  expect(screen.getByRole('button', { name: /^Choose your cameras/ }).textContent).toContain(
    '1 selected',
  )
})

test('the required hub cannot be changed', () => {
  const hub = within(panel().getByRole('group', { name: /Sense Hub/ }))
  for (const button of hub.getAllByRole<HTMLButtonElement>('button')) {
    expect(button.disabled).toBe(true)
  }
})

test('a saved system comes back on the next visit, and unsaved changes do not', () => {
  fireEvent.click(card('Wyze Cam v4').getByLabelText('Black'))
  click(card('Wyze Cam v4'), /^Add one/)
  click(panel(), 'Save my system for later')
  expect(panel().getByRole('status').textContent).toMatch(/^Saved!/)

  click(card('Wyze Cam v4'), /^Add one/)
  expect(panel().getByRole('status').textContent).toBe('')

  cleanup()
  render(<App />)
  expect(quantity(panel(), 'Wyze Cam v4, White')).toBe('1')
  expect(quantity(panel(), 'Wyze Cam v4, Black')).toBe('1')
  expect(card('Wyze Cam v4').getByLabelText<HTMLInputElement>('Black').checked).toBe(true)
})

test('checkout opens a confirmation', () => {
  click(panel(), 'Checkout')
  expect(screen.getByRole('dialog', { name: 'Your system is ready' })).toBeTruthy()
})
