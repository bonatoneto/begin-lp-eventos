import type { FormStepProps } from "./type";
import { CheckBoxInput } from "components/Inputs/checkBoxInput";
import { FormStep } from "./formStep";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";

export const FormStep4 = ({ toggleStep, currentStep }: FormStepProps) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    setValue("choppDrinksOptions", watch("choppDrinksOptions") || []);
  }, []);

  const choppDrinksOptions = watch("choppDrinksOptions") || [];

  const handleCheckboxChange = (option: string) => {
    const updatedOptions = choppDrinksOptions.includes(option)
      ? choppDrinksOptions.filter((item: string) => item !== option)
      : [...choppDrinksOptions, option];

    if (updatedOptions.length <= 3) {
      setValue("choppDrinksOptions", updatedOptions);
    }
  };

  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <div className='flex flex-col items-center gap-4'>
        <h3 className='text-2xl md:text-5xl font-bold text-center'>
          Quais opções de drinks em chopeira você quer?
        </h3>
        <p className='text-base md:text-2xl font-light'>
          Selecione até (3) duas opções:
        </p>
      </div>
      <ul className='flex justify-center max-w-[560px] flex-wrap gap-8'>
        {[
          "ICE COM MORANGO",
          "OLHA O MATE!",
          "ORANGE SPRITZ",
          "CUBA LIBRE",
          "MOSCOW MULE",
          "GIN TÔNICA BEGIN",
          "GIN TÔNICA TROPICAL",
          "GIN TÔNICA FRUTAS VERMELHAS",
        ].map((label, index) => (
          <li key={`${index}-${label}`}>
            <CheckBoxInput
              id={`option-${index + 1}`}
              label={label}
              value={label}
              {...register("choppDrinksOptions")}
              onChange={() => {
                handleCheckboxChange(label);
              }}
            />
          </li>
        ))}
        {errors.choppDrinksOptions && (
          <p className='text-light-yellow'>
            {errors.choppDrinksOptions.message as string}
          </p>
        )}
      </ul>
    </FormStep>
  );
};
