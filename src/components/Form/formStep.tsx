import { ArrowButton } from "components/arrowButton"
import { PageContent } from "components/pageContent"
import { Steps } from "components/steps"
import type { FormStepProps } from "./type"

export const FormStep = ({ toggleStep, currentStep, children }: FormStepProps) => {
  return (
    <PageContent>
      <form className='relative flex flex-col md:justify-center items-center h-screen gap-6 md:gap-10 py-16'>
        <Steps currentStep={currentStep} />
        {children}
        <div className='absolute left-0 bottom-16'>
          <ArrowButton
            arrowDirection='left'
            onClick={() => toggleStep(currentStep - 1)}
          />
        </div>
        <div className='absolute right-0 bottom-16'>
          <ArrowButton
            arrowDirection='right'
            onClick={() => toggleStep(currentStep + 1)}
          />
        </div>
      </form>
    </PageContent>
  )
}