"use client";
import { FormButton } from "components/formButton";
import { Item } from "./item";
import type { FormStepProps, FormValues } from "./type";
import { PageContent } from "components/pageContent";
import { Steps } from "components/steps";
import { useFormContext } from "react-hook-form";

export const FormStep7 = ({ currentStep, toggleStep }: FormStepProps) => {
  const { getValues } = useFormContext();
  const data = getValues() as FormValues;

  return (
    <PageContent>
      <div className='relative flex flex-col justify-center items-center h-screen gap-10 py-16'>
        <Steps currentStep={currentStep} />
        <div className='flex flex-col gap-8 md:gap-16 items-center'>
          <h3 className='text-2xl md:text-5xl font-bold text-center'>
            Revise o seu pedido
          </h3>
          <div className='flex'>
            <div className='flex flex-col gap-2 pr-4 md:pr-8'>
              <h4 className='text-2xl font-light'>Drinks em chopeira</h4>
              <ul className='flex flex-col gap-2 items-start'>
                {data.choppDrinksOptions.map((item, index) => (
                  <li key={`${index}-${item}`} className='w-full'>
                    <Item onClick={() => toggleStep(currentStep - 3)}>
                      {item}
                    </Item>
                  </li>
                ))}
                {data.choppWhiskyDrinksOptions.map((item, index) => (
                  <li key={`${index}-${item}`} className='w-full'>
                    <Item onClick={() => toggleStep(currentStep - 2)}>
                      {item}
                    </Item>
                  </li>
                ))}
              </ul>
            </div>
            <div className='w-[2px] bg-red-light h-full rounded-full' />
            <div className='flex flex-col gap-2 pl-4 md:pl-8'>
              <h3 className='text-2xl font-light'>Drinks em coqueteleira</h3>
              <ul className='flex flex-col gap-2 items-start'>
                {data.cocktailDrinksOptions.map((item, index) => (
                  <li key={`${index}-${item}`} className='w-full'>
                    <Item onClick={() => toggleStep(currentStep - 1)}>
                      {item}
                    </Item>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FormButton variant='white' type='submit'>
            Finalizar pedido
          </FormButton>
        </div>
      </div>
    </PageContent>
  );
};
