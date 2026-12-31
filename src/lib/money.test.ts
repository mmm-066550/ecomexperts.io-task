import { expect, test } from 'vitest'
import { formatPrice } from './money'

test('formats cents as dollars', () => {
  expect(formatPrice(2798)).toBe('$27.98')
  expect(formatPrice(0)).toBe('$0.00')
  expect(formatPrice(123456)).toBe('$1,234.56')
})
