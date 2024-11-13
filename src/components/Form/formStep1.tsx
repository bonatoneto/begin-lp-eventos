"use client";

import { FormButton } from "components/formButton";
import { PageContent } from "components/pageContent";
import type { FormStepProps } from "./type";

export function FormStep1({ toggleStep }: FormStepProps) {
  return (
    <PageContent>
      <div className='flex flex-col justify-center items-center h-screen gap-6 md:gap-10 py-16'>
        <h3 className='text-[40px] text-center md:text-5xl font-bold'>
          Contrate agora o Bar da Begin
        </h3>
        <FormButton variant='white' onClick={() => toggleStep(1)} type='button'>
          Começar
        </FormButton>
        <p className='text-base md:text-2xl text-center'>
          É rápido, leva 30 segundos para curtir a sua festa na tranquilidade!
        </p>
        <p className='text-xs md:text-base absolute bottom-16'>
          Ou se preferir fale agora com um de nossos atendentes!
        </p>
      </div>
    </PageContent>
  );
}
