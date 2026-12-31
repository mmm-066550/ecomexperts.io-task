/** All prices are whole cents, to avoid floating point rounding. */
export type Cents = number

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** 2798 -> "$27.98" */
export function formatPrice(cents: Cents): string {
  return dollars.format(cents / 100)
}
