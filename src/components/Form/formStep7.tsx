import { FormButton } from "components/formButton";
import { Item } from "./item";
import type { FormStepProps } from "./type";
import { PageContent } from "components/pageContent";
import { Steps } from "components/steps";

export const FormStep7 = ({ currentStep, toggleStep }: FormStepProps) => {
  return (
    <PageContent>
      <form className='relative flex flex-col justify-center items-center h-screen gap-10 py-16'>
        <Steps currentStep={currentStep} />
        <div className='flex flex-col gap-16 items-center'>
          <h3 className='text-5xl font-bold'>Revise o seu pedido</h3>
          <div className='flex'>
            <div className='flex flex-col gap-2 pr-8'>
              <h4 className='text-2xl font-light'>Drinks em chopeira</h4>
              <ul className='flex flex-col gap-2 items-start'>
                <li>
                  <Item>Orange Spritz</Item>
                </li>
                <li>
                  <Item>Moskow Mule</Item>
                </li>
                <li>
                  <Item>Mojito</Item>
                </li>
                <li>
                  <Item>Whisky & Coke</Item>
                </li>
                <li>
                  <Item>Honey Lemonade</Item>
                </li>
              </ul>
            </div>
            <div className='w-[2px] bg-red-light h-full rounded-full' />
            <div className='flex flex-col gap-2 pl-8'>
              <h3 className='text-2xl font-light'>Drinks em coqueteleira</h3>
              <ul className='flex flex-col gap-2 items-start'>
                <li>
                  <Item>Daiquiri</Item>
                </li>
                <li>
                  <Item>Gimlet</Item>
                </li>
              </ul>
            </div>
          </div>
          <FormButton
            variant='white'
            onClick={() => toggleStep(currentStep + 1)}>
            Finalizar pedido
          </FormButton>
        </div>
      </form>
    </PageContent>
  );
};
