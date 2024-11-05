import type { FormStepProps } from "./type";
import { CheckBoxInput } from "components/Inputs/checkBoxInput";
import { FormStep } from "./formStep";

export const FormStep4 = ({ toggleStep, currentStep }: FormStepProps) => {
  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <div className='flex flex-col items-center gap-4'>
        <h3 className='text-2xl md:text-5xl font-bold text-center'>
          Quais opções de drinks em chopeira você quer?
        </h3>
        <p className='text-base md:text-2xl font-light'>Selecione até (2) duas opções:</p>
      </div>
      <div className='flex justify-center max-w-[560px] flex-wrap gap-8'>
        <CheckBoxInput id='option-1' label='Orange Spritz' />
        <CheckBoxInput id='option-2' label='Mojito' />
        <CheckBoxInput id='option-3' label='Moskow Mule' />
        <CheckBoxInput id='option-4' label='Olha o Mate!' />
        <CheckBoxInput id='option-5' label='Pinã Colada Fresh' />
        <CheckBoxInput id='option-6' label='Cuba Libre' />
        <CheckBoxInput id='option-7' label='Gin Tônica' />
        <CheckBoxInput id='option-8' label='Gin Fizz' />
      </div>
    </FormStep>
  );
};
