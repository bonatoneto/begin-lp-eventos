"use client";

import { Input } from "components/Inputs/input";
import type { FormStepProps } from "./type";
import { FormStep } from "./formStep";

export function FormStep2({ toggleStep, currentStep }: FormStepProps) {
  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <h3 className='text-2xl md:text-5xl font-bold text-center'>Fale um pouco sobre você</h3>
      <div className='flex flex-col gap-6 w-full max-w-[400px]'>
        <Input
          id='name'
          label='Qual seu nome?'
          placeholder='Nome completo'
          type='text'
        />
        <Input
          id='cpf'
          label='Digite seu CPF'
          placeholder='000.000.000-00'
          type='text'
        />
        <Input
          id='tel'
          label='E o seu número do WhatsApp'
          placeholder='(00) 00000-0000'
          type='tel'
        />
      </div>
    </FormStep>
  );
}
