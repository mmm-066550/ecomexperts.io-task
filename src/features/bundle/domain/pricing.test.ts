import { expect, test } from 'vitest'
import { getMonthlyPayment } from './pricing'

test('scales the monthly payment with the total', () => {
  const financing = { exampleTotal: 18789, exampleMonthly: 1919 }
  expect(getMonthlyPayment(18789, financing)).toBe(1919)
  expect(getMonthlyPayment(18789 * 2, financing)).toBe(3838)
  expect(getMonthlyPayment(0, financing)).toBe(0)
})
