interface Props {
  name: string
  isSelected: boolean
  onToggle: () => void
}

/** Plans are on or off, so they get a button instead of a quantity stepper. */
export function PlanToggle({ name, isSelected, onToggle }: Props) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onToggle}
      className={`h-7 cursor-pointer rounded-control border border-brand px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${isSelected ? 'bg-brand text-white' : 'text-brand hover:bg-brand/5'}`}
    >
      {isSelected ? 'Selected' : 'Select'}
      <span className="sr-only"> {name}</span>
    </button>
  )
}
