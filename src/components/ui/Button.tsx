import type { ComponentProps } from 'react'

interface Props extends ComponentProps<'button'> {
  look: 'primary' | 'outline'
}

const looks = {
  primary: 'min-h-12 w-full rounded-control bg-brand px-4 text-[17px] font-bold text-white hover:bg-brand/90',
  outline:
    'min-h-[39px] rounded-button border border-accent px-6 text-lg leading-6 font-semibold text-accent hover:bg-accent/5',
}

export function Button({ look, className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`cursor-pointer transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${looks[look]} ${className}`}
      {...props}
    />
  )
}
