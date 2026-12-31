import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, test } from 'vitest'
import App from '@/App'

const card = (name: string) =>
  within(screen.getByRole('heading', { level: 3, name }).closest('article')!)
const quantity = (name: string) => card(name).getByRole('group', { name: /^Quantity/ }).textContent
const add = (name: string) => fireEvent.click(card(name).getByRole('button', { name: /^Add one/ }))
const pick = (name: string, color: string) => fireEvent.click(card(name).getByLabelText(color))
const isChecked = (name: string, color: string) =>
  card(name).getByLabelText<HTMLInputElement>(color).checked

beforeEach(() => {
  render(<App />)
})

describe('colors', () => {
  test('the stepper follows the active color, and other colors keep their quantity', () => {
    add('Wyze Cam v4')
    expect(quantity('Wyze Cam v4')).toBe('2')

    pick('Wyze Cam v4', 'Black')
    expect(quantity('Wyze Cam v4')).toBe('0')
    add('Wyze Cam v4')
    expect(quantity('Wyze Cam v4')).toBe('1')

    pick('Wyze Cam v4', 'White')
    expect(quantity('Wyze Cam v4')).toBe('2')
  })

  test('no color is highlighted until one is picked or added', () => {
    const name = 'Wyze Cam Floodlight v2'
    expect(isChecked(name, 'White')).toBe(false)
    add(name)
    expect(isChecked(name, 'White')).toBe(true)
  })

  test('a product without colors has no color selector', () => {
    expect(card('Wyze Duo Cam Doorbell').queryByRole('radio')).toBeNull()
  })
})

test('the step count goes up once per product, not per color', () => {
  add('Wyze Duo Cam Doorbell')
  pick('Wyze Cam v4', 'Grey')
  add('Wyze Cam v4')
  expect(screen.getByRole('button', { name: /^Choose your cameras/ }).textContent).toContain(
    '3 selected',
  )
})

test('selecting a plan replaces the other one, and clicking it again removes it', () => {
  fireEvent.click(screen.getByRole('button', { name: /^Choose your plan/ }))
  const planButton = (name: string) =>
    screen.getByRole('button', { name: new RegExp(`^Select(ed)? ${name}$`) })
  const isPressed = (name: string) =>
    planButton(name).getAttribute('aria-pressed')
  expect(isPressed('Cam Unlimited')).toBe('true')

  fireEvent.click(planButton('Cam Plus'))
  expect(isPressed('Cam Plus')).toBe('true')
  expect(isPressed('Cam Unlimited')).toBe('false')

  fireEvent.click(planButton('Cam Plus'))
  expect(isPressed('Cam Plus')).toBe('false')
})
