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
      className={`h-7 cursor-pointer transition active:scale-95 rounded-control border border-accent px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${isSelected ? 'bg-brand text-white' : 'text-accent hover:bg-accent/5'}`}
    >
      {isSelected ? 'Selected' : 'Select'}
      <span className="sr-only"> {name}</span>
    </button>
  )
}
