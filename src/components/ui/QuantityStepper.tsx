interface Props {
  /** Product name, used by screen readers. */
  label: string
  value: number
  onChange: (value: number) => void
  look: 'card' | 'review'
  /** Shows the quantity but doesn't let it change. */
  locked?: boolean
}

// The invisible "before" area makes the small 20px buttons easier to tap.
const buttonBase =
  'relative grid size-5 cursor-pointer transition active:not-disabled:scale-90 place-items-center rounded-control before:absolute before:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent disabled:cursor-not-allowed'

// The icons are dark grey files, so dark mode brightens them.
const iconClass = 'dark:brightness-250 in-disabled:dark:opacity-40'

const looks = {
  card: {
    group: 'w-20 justify-center gap-2.5',
    value: 'text-base leading-5 font-medium',
    button:
      'bg-control enabled:hover:bg-control-border disabled:border-2 disabled:border-control-border disabled:bg-surface',
    minus: '/images/icons/card-minus.svg',
    minusDisabled: '/images/icons/card-minus-disabled.svg',
    plus: '/images/icons/card-plus.svg',
  },
  review: {
    group: 'w-18 justify-between',
    value: 'text-sm leading-4 font-semibold',
    button:
      'bg-surface enabled:hover:bg-control-border disabled:border disabled:border-divider disabled:bg-control-disabled',
    minus: '/images/icons/review-minus.svg',
    minusDisabled: '/images/icons/review-minus.svg',
    plus: '/images/icons/review-plus.svg',
  },
}

export function QuantityStepper({ label, value, onChange, look, locked = false }: Props) {
  const styles = looks[look]
  const minusDisabled = locked || value <= 0

  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className={`flex shrink-0 items-center py-1 ${styles.group}`}
    >
      <button
        type="button"
        aria-label={`Remove one ${label}`}
        disabled={minusDisabled}
        onClick={() => onChange(value - 1)}
        className={`${buttonBase} ${styles.button}`}
      >
        <img src={minusDisabled ? styles.minusDisabled : styles.minus} alt="" className={iconClass} />
      </button>
      <span aria-live="polite" className={`text-body tabular-nums ${styles.value}`}>
        {value}
      </span>
      <button
        type="button"
        aria-label={`Add one ${label}`}
        disabled={locked}
        onClick={() => onChange(value + 1)}
        className={`${buttonBase} ${styles.button}`}
      >
        <img src={styles.plus} alt="" className={iconClass} />
      </button>
    </div>
  )
}
