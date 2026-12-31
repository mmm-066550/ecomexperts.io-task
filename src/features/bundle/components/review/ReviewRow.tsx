import type { ReactNode } from 'react'

interface Props {
  image: string
  imageClassName?: string
  name: string
  stepper?: ReactNode
  price: ReactNode
}

/** Shared layout for product lines and the shipping row. */
export function ReviewRow({ image, imageClassName = '', name, stepper, price }: Props) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <img
          src={image}
          alt=""
          className={`size-[41px] shrink-0 photo-outline rounded-thumb bg-white object-contain dark:bg-transparent ${imageClassName}`}
        />
        <span className="min-w-0 flex-1 text-xs leading-4 font-medium md:text-sm tracking-[0.005em]">
          {name}
        </span>
        {stepper}
      </div>
      {price}
    </div>
  )
}
