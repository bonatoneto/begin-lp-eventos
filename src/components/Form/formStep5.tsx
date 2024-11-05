"use client";

import { FormButton } from "components/formButton";
import { FormStep } from "./formStep";
import type { FormStepProps } from "./type";
import { useState } from "react";
import { CheckBoxInput } from "components/Inputs/checkBoxInput";

export const FormStep5 = ({ currentStep, toggleStep }: FormStepProps) => {
  const [isUpgrade, setUpgrade] = useState(false);

  function showUpgradeForm() {
    setUpgrade(!isUpgrade);
  }
  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <div className={`flex flex-col ${isUpgrade === true ? 'gap-4' : 'gap-16'}`}>
        <h3 className='text-2xl md:text-5xl font-bold max-w-2xl text-center'>
          Que tal fazer um upgrade nesse pedido?
        </h3>
        <div className={`${isUpgrade === false ? 'flex' : 'hidden' } justify-center gap-4`}>
          <FormButton variant='white' onClick={showUpgradeForm}>
            Quero Fazer upgrade
          </FormButton>
          <FormButton
            variant='redLight'
            onClick={() => toggleStep(currentStep + 1)}>
            Não tenho interesse
          </FormButton>
        </div>
        <div className={`${isUpgrade === true ? 'flex' : 'hidden'} flex-col gap-16`}>
          <p className="text-center text-2xl font-light">Selecione drinks com whisky que irão na chopeira</p>
          <div className="flex flex-wrap gap-8 justify-center">
            <CheckBoxInput id="option-1" label="HighBall de Maracujá" />
            <CheckBoxInput id="option-2" label="Whisky & Coke" />
            <CheckBoxInput id="option-3" label="Honey Lemonade" />
          </div>
        </div>
      </div>
    </FormStep>
  );
};
