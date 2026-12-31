import type { ReactNode } from 'react'
import { countSelectedProducts } from '../../domain/selectors'
import type { Step } from '../../domain/types'
import { useBundleStore } from '../../store/useBundleStore'
import { getStepHeaderId } from './stepIds'

interface Props {
  step: Step
  number: number
  totalSteps: number
  children: ReactNode
}

/** One accordion step. The children are shown only while the step is open. */
export function BuilderStep({ step, number, totalSteps, children }: Props) {
  const isOpen = useBundleStore((state) => state.openStepId === step.id)
  const selectedCount = useBundleStore((state) => countSelectedProducts(step, state.quantities))
  const toggleStep = useBundleStore((state) => state.toggleStep)

  const headerId = getStepHeaderId(step.id)
  const panelId = `step-${step.id}-panel`

  return (
    <section className={isOpen ? 'rounded-card bg-panel pt-[15px]' : ''}>
      <p
        className={`px-[15px] pb-[5px] leading-none font-medium tracking-[1.6px] text-label uppercase ${isOpen ? 'text-xs' : 'text-[10px]'}`}
      >
        Step {number} of {totalSteps}
      </p>

      <div className={`border-t-[0.5px] border-heading ${isOpen ? '' : 'border-b-[0.5px]'}`}>
        <h2>
          <button
            type="button"
            id={headerId}
            aria-expanded={isOpen}
            aria-controls={isOpen ? panelId : undefined}
            onClick={() => toggleStep(step.id)}
            className={`flex w-full cursor-pointer items-center gap-2 px-[15px] pt-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ${isOpen ? 'pb-[15px]' : 'pb-5'}`}
          >
            <span className="grid size-[26px] shrink-0 place-items-center">
              <img src={step.icon} alt="" className="max-w-none" />
            </span>
            <span className="flex-1 text-[22px] leading-none font-semibold text-body">
              {step.title}
            </span>
            <span className="flex shrink-0 items-center gap-1">
              {/* Closed steps show their count on phones only, as in the design. */}
              <span
                className={`text-sm leading-4 font-medium text-brand ${isOpen ? '' : 'md:hidden'}`}
              >
                {selectedCount} selected
              </span>
              <img src={`/images/icons/chevron-${isOpen ? 'up' : 'down'}.svg`} alt="" />
            </span>
          </button>
        </h2>

        {isOpen && (
          <div id={panelId} role="region" aria-labelledby={headerId} className="px-[15px] pb-5">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
