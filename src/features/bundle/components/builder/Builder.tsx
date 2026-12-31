import { flushSync } from 'react-dom'
import { Button } from '@/components/ui/Button'
import type { Step } from '../../domain/types'
import { useBundleStore } from '../../store/useBundleStore'
import { BuilderStep } from './BuilderStep'
import { ProductCard } from './ProductCard'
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
    <div className="flex flex-col gap-[5px] md:gap-[13px]">
      {steps.map((step, index) => {
        const nextStep = steps.at(index + 1)
        return (
          <BuilderStep key={step.id} step={step} number={index + 1} totalSteps={steps.length}>
            {/* Two per row. A last odd card is centered, as in the design. */}
            <ul className="flex flex-wrap justify-center gap-[15px]">
              {step.products.map((product) => (
                <li key={product.id} className="w-full md:w-[calc(50%-7.5px)]">
                  <ProductCard product={product} selection={step.selection} />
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
