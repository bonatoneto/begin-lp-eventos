import { CheckBoxInput } from "components/Inputs/checkBoxInput";
import { FormStep } from "./formStep";
import type { FormStepProps } from "./type";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";

export const FormStep6 = ({ currentStep, toggleStep }: FormStepProps) => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    setValue("cocktailDrinksOptions", watch("cocktailDrinksOptions") || []);
  }, []);

  const cocktailDrinksOptions = watch("cocktailDrinksOptions") || [];

  const handleCheckboxChange = (option: string) => {
    const updatedOptions = cocktailDrinksOptions.includes(option)
      ? cocktailDrinksOptions.filter((item: string) => item !== option)
      : [...cocktailDrinksOptions, option];

    if (updatedOptions.length <= 3) {
      setValue("cocktailDrinksOptions", updatedOptions);
    }
  };

  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <div className='flex flex-col gap-16'>
        <div className='flex flex-col gap-4 items-center'>
          <h3 className='text-2xl md:text-5xl font-bold max-w-2xl text-center'>
            Agora as opções de drinks em coqueteleira
          </h3>
          <p className='text-base md:text-2xl font-light'>
            Selecione ate (2) duas opções:
          </p>
        </div>
        <ul className='flex flex-wrap mx-auto max-w-[560px] gap-8 justify-center'>
          {["DAIQUIRI DE LIMÃO", "DAIQUIRI TROPICAL", "DAIQUIRI DE MORANGO", "GIMLET DE LIMÃO","GIMLET TROPICAL","GIMLET DE MORANGO", 
          "CAIPIRINHA DE LIMÃO", "CAIPIROSKA DE LIMÃO", "CAIPIROSKA DE MORANGO", "CAIPIROSKA DE MARACUJÁ",  "CAIPIROSKA TROPICAL",
          "CAIPIROSKA DE FRUTAS VERMELHAS", "CAIPIROSKA DE AMORA","CAIPIROSKA DE ABACAXI","CAIPIROSKA DE KIWI",
          "PIÑA COLADA BEGIN",

          ].map((label, index) => (
            <li key={`${index}-${label}`}>
              <CheckBoxInput
                id={`option-${index + 1}`}
                label={label}
                value={label}
                {...register("cocktailDrinksOptions")}
                onChange={() => {
                  handleCheckboxChange(label);
                }}
              />
            </li>
          ))}
        </ul>
      </div>
      {errors.cocktailDrinksOptions && (
        <p className='text-light-yellow mx-auto'>
          {errors.cocktailDrinksOptions.message as string}
        </p>
      )}
    </FormStep>
  );
};
