import { useState } from 'react'
import { useBundleStore } from '../../store/useBundleStore'

export function SaveSystemButton() {
  const quantities = useBundleStore((state) => state.quantities)
  const save = useBundleStore((state) => state.save)
  const [result, setResult] = useState<{ ok: boolean; quantities: typeof quantities }>()

  // The message goes away once the system changes, because the save is then out of date.
  const isCurrent = result?.quantities === quantities
  const message = result?.ok
    ? 'Saved! Your system will be here when you come back.'
    : 'We couldn’t save your system in this browser.'

  return (
    <div className="mt-2 text-center">
      <button
        type="button"
        onClick={() => setResult({ ok: save(), quantities })}
        className="mx-auto block cursor-pointer text-xs leading-[1.2] md:text-sm text-label italic underline hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Save my system for later
      </button>
      <p role="status" className={`text-xs font-medium ${result?.ok ? 'text-success' : 'text-sale'}`}>
        {isCurrent && message}
      </p>
    </div>
  )
}
