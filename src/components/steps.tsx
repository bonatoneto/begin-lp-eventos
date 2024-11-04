"use client";

import { useForm } from "hooks/useForm";

type StepsProps = {
  currentStep: number
}

export const Steps = ({ currentStep }: StepsProps) => {
  const { formComponents } = useForm();

  return (
    <ol className='flex gap-4'>
      {formComponents.slice(0, - 2).map((item, index) => (
        <li
          className={`${currentStep !== index + 1 ? "bg-transparent border-2 border-red-light opacity-30 text-red-light" : "bg-red-light"} flex justify-center items-center px-8 py-2 rounded-full text-dark-red max-w-[72px] font-black`}
          key={`${index}-${item.key}`}>
          {index + 1}
        </li>
      ))}
    </ol>
  );
};
