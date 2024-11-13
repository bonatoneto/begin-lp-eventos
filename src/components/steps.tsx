"use client";

import { useStepForm } from "hooks/useStepForm";

type StepsProps = {
  currentStep: number;
};

export const Steps = ({ currentStep }: StepsProps) => {
  const { formComponents } = useStepForm();

  return (
    <ol className='flex gap-2 md:gap-4'>
      {formComponents.slice(0, -2).map((item, index) => (
        <li
          className={`${currentStep !== index + 1 ? "bg-transparent border md:border-2 border-red-light opacity-30 text-red-light" : "bg-red-light"} flex justify-center items-center rounded-full text-dark-red h-8 md:h-10 w-12 md:w-[72px] text-xs md:text-base font-black`}
          key={`${index}-${item.key}`}>
          {index + 1}
        </li>
      ))}
    </ol>
  );
};
