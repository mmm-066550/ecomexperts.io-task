import { formatPrice } from '@/features/bundle/domain/pricing'
import type { Cents } from '@/features/bundle/domain/types'

interface Props {
  price: Cents
  compareAtPrice?: Cents
  monthly?: boolean
  look: 'card' | 'review'
}

const looks = {
  card: {
    group: 'gap-[3px] text-base leading-none tracking-[0.6px]',
    compareAt: 'text-sale',
    price: 'text-price',
  },
  review: {
    group: 'text-xs leading-4 tracking-[0.005em] md:text-sm',
    compareAt: 'font-medium text-compare',
    price: 'font-semibold text-brand',
  },
}

export function Price({ price, compareAtPrice, monthly = false, look }: Props) {
  const styles = looks[look]
  const suffix = monthly ? '/mo' : ''

  return (
    <div className={`flex shrink-0 flex-col items-end text-right whitespace-nowrap ${styles.group}`}>
      {compareAtPrice !== undefined && compareAtPrice > price && (
        <s className={styles.compareAt}>
          <span className="sr-only">Was </span>
          {formatPrice(compareAtPrice)}
          {suffix}
        </s>
      )}
      <span className={styles.price}>{price === 0 ? 'FREE' : formatPrice(price) + suffix}</span>
    </div>
  )
}
