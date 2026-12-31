import { flushSync } from 'react-dom'
import { Button } from '@/components/ui/Button'
import type { Step } from '../../domain/types'
import { useBundleStore } from '../../store/useBundleStore'
import { BuilderStep } from './BuilderStep'
import { getStepHeaderId } from './stepIds'

export function Builder() {
  const steps = useBundleStore((state) => state.catalog.steps)
  const toggleStep = useBundleStore((state) => state.toggleStep)

  function goToStep(step: Step) {
    // Update the page first, so we scroll to where the next step ends up.
    flushSync(() => toggleStep(step.id))
    const header = document.getElementById(getStepHeaderId(step.id))
    header?.focus({ preventScroll: true })
    header?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <div className="flex flex-col gap-[13px]">
      {steps.map((step, index) => {
        const nextStep = steps.at(index + 1)
        return (
          <BuilderStep key={step.id} step={step} number={index + 1} totalSteps={steps.length}>
            {/* Placeholder until the product cards are built. */}
            <ul className="space-y-2">
              {step.products.map((product) => (
                <li key={product.id} className="rounded-card bg-white p-4">
                  {product.name}
                </li>
              ))}
            </ul>
            {nextStep && (
              <div className="mt-[15px] text-center">
                <Button look="outline" onClick={() => goToStep(nextStep)}>
                  Next: {nextStep.title}
                </Button>
              </div>
            )}
          </BuilderStep>
        )
      })}
    </div>
  )
}
