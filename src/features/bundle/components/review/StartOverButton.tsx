import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { useBundleStore } from '../../store/useBundleStore'
import { REVIEW_TITLE_ID } from './reviewIds'

/** Hidden until something changes, so the page still loads like the design. */
export function StartOverButton() {
  const isDefault = useBundleStore((state) => state.quantities === state.catalog.initialState.quantities)
  const startOver = useBundleStore((state) => state.startOver)
  const dialog = useRef<HTMLDialogElement>(null)

  if (isDefault) return null

  function confirm() {
    dialog.current?.close()
    // This button is about to disappear, so keep keyboard focus inside the panel.
    document.getElementById(REVIEW_TITLE_ID)?.focus({ preventScroll: true })
    startOver()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="mx-auto mt-2 block cursor-pointer text-xs font-medium text-label underline hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Start over
      </button>
      <Dialog
        ref={dialog}
        id="start-over-title"
        title="Start over?"
        text="This brings back the default system and deletes your saved one."
      >
        <Button look="primary" onClick={confirm}>
          Yes, start over
        </Button>
        <Button look="outline" type="submit" className="w-full">
          Keep my system
        </Button>
      </Dialog>
    </>
  )
}
