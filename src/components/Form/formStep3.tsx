"use client";

import { Input } from "components/Inputs/input";
import type { FormStepProps } from "./type";
import { FormStep } from "./formStep";
import { useFormContext } from "react-hook-form";
import { handleDateMask, handleTimeMask } from "utils/masks";

export const FormStep3 = ({ toggleStep, currentStep }: FormStepProps) => {
  const { register } = useFormContext();

  return (
    <FormStep toggleStep={toggleStep} currentStep={currentStep}>
      <h3 className='text-2xl md:text-5xl font-bold text-center'>
        E o evento, nos diga um pouco mais...
      </h3>
      <div className='flex flex-col gap-6 w-full max-w-[400px]'>
        <Input
          id='date'
          label='Informe o dia'
          placeholder='Dia / Mês / Ano'
          type='text'
          {...register("date", {
            onChange: handleDateMask
          })}
        />
        <Input
          id='city'
          label='Cidade do evento'
          placeholder='Selecione a cidade'
          type='text'
          {...register("city")}
        />
        <Input
          id='local'
          label='Local do evento'
          placeholder='Insira o local'
          type='text'
          {...register("local")}
        />
        <Input
          id='hour'
          label='Qual horário deseja iniciar o bar'
          placeholder='00h00'
          type='text'
          {...register("hour", {
            onChange: handleTimeMask
          })}
        />
      </div>
    </FormStep>
  );
};
