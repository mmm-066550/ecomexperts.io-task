import type { ReactNode, Ref } from 'react'

interface Props {
  ref: Ref<HTMLDialogElement>
  /** Must be unique on the page. */
  id: string
  title: string
  text: string
  /** Buttons. A submit button closes the dialog. */
  children: ReactNode
}

export function Dialog({ ref, id, title, text, children }: Props) {
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className="m-auto w-[min(360px,calc(100%-32px))] rounded-card bg-surface p-6 text-center text-body backdrop:bg-black/50 open:animate-reveal"
    >
      <h2 id={id} className="text-[22px] font-semibold text-heading">
        {title}
      </h2>
      <p className="mt-2 mb-5 text-sm font-medium text-heading/75">{text}</p>
      <form method="dialog" className="space-y-2">
        {children}
      </form>
    </dialog>
  )
}
