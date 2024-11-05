import { CheckBoxInput } from "components/Inputs/checkBoxInput";
import { FormStep } from "./formStep";
import type { FormStepProps } from "./type";

export const FormStep6 = ({ currentStep, toggleStep }: FormStepProps) => {
  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <div className='flex flex-col gap-16'>
        <div className='flex flex-col gap-4 items-center'>
          <h3 className='text-2xl md:text-5xl font-bold max-w-2xl text-center'>
            Agora as opções de drinks em coqueteleira
          </h3>
          <p className="text-base md:text-2xl font-light">Selecione ate (2) duas opções:</p>
        </div>
        <div className='flex flex-wrap gap-8 justify-center'>
          <CheckBoxInput id='option-1' label='Daiquiri' />
          <CheckBoxInput id='option-2' label='Gimlet' />
          <CheckBoxInput id='option-3' label='Caipirinhas' />
        </div>
      </div>
    </FormStep>
  );
};
