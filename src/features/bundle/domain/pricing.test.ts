import { expect, test } from 'vitest'
import { formatPrice, getMonthlyPayment } from './pricing'

test('formats cents as dollars', () => {
  expect(formatPrice(2798)).toBe('$27.98')
  expect(formatPrice(0)).toBe('$0.00')
  expect(formatPrice(123456)).toBe('$1,234.56')
})

test('scales the monthly payment with the total', () => {
  const financing = { exampleTotal: 18789, exampleMonthly: 1919 }
  expect(getMonthlyPayment(18789, financing)).toBe(1919)
  expect(getMonthlyPayment(18789 * 2, financing)).toBe(3838)
  expect(getMonthlyPayment(0, financing)).toBe(0)
})
