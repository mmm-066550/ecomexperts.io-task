import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Price } from './Price'
import { QuantityStepper } from './QuantityStepper'

const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name })

describe('QuantityStepper', () => {
  test('asks for one more or one less', () => {
    const onChange = vi.fn()
    render(<QuantityStepper label="Cam" look="card" value={2} onChange={onChange} />)
    fireEvent.click(button('Add one Cam'))
    fireEvent.click(button('Remove one Cam'))
    expect(onChange.mock.calls).toEqual([[3], [1]])
  })

  test('cannot go below zero', () => {
    render(<QuantityStepper label="Cam" look="card" value={0} onChange={() => {}} />)
    expect(button('Remove one Cam').disabled).toBe(true)
    expect(button('Add one Cam').disabled).toBe(false)
  })

  test('locked disables both buttons', () => {
    render(<QuantityStepper label="Hub" look="review" value={1} onChange={() => {}} locked />)
    expect(button('Remove one Hub').disabled).toBe(true)
    expect(button('Add one Hub').disabled).toBe(true)
  })
})

describe('Price', () => {
  test('shows the old price only when it is higher', () => {
    const { container, rerender } = render(<Price look="card" price={2798} compareAtPrice={3598} />)
    expect(container.querySelector('s')?.textContent).toBe('Was $35.98')
    rerender(<Price look="card" price={2798} compareAtPrice={2798} />)
    expect(container.querySelector('s')).toBeNull()
  })

  test('shows FREE for zero, and /mo for monthly prices', () => {
    render(<Price look="review" price={0} compareAtPrice={2992} />)
    render(<Price look="review" price={999} monthly />)
    expect(screen.getByText('FREE')).toBeTruthy()
    expect(screen.getByText('$9.99/mo')).toBeTruthy()
  })
})
