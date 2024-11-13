"use client";

import { FormButton } from "components/formButton";
import { FormStep } from "./formStep";
import type { FormStepProps } from "./type";
import { useEffect, useState } from "react";
import { CheckBoxInput } from "components/Inputs/checkBoxInput";
import { useFormContext } from "react-hook-form";

export const FormStep5 = ({ currentStep, toggleStep, isUpgrade, showUpgradeForm}: FormStepProps) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    setValue(
      "choppWhiskyDrinksOptions",
      watch("choppWhiskyDrinksOptions") || [],
    );
  }, []);

  const choppWhiskyDrinksOptions = watch("choppWhiskyDrinksOptions") || [];

  const handleCheckboxChange = (option: string) => {
    const updatedOptions = choppWhiskyDrinksOptions.includes(option)
      ? choppWhiskyDrinksOptions.filter((item: string) => item !== option)
      : [...choppWhiskyDrinksOptions, option];

    if (updatedOptions.length <= 3) {
      setValue("choppWhiskyDrinksOptions", updatedOptions);
    }
  };

  return (
    <FormStep
      currentStep={currentStep}
      toggleStep={toggleStep}
      isUpgrade={isUpgrade}>
      <div
        className={`flex flex-col ${isUpgrade === true ? "gap-4" : "gap-16"}`}>
        <h3 className='text-2xl md:text-5xl font-bold max-w-2xl text-center'>
          Que tal fazer um upgrade nesse pedido?
        </h3>
        <div
          className={`${isUpgrade === false ? "flex" : "hidden"} justify-center gap-4`}>
          <FormButton type="button" variant='white' onClick={showUpgradeForm}>
            Quero Fazer upgrade
          </FormButton>
          <FormButton
            variant='redLight'
            type="button"
            onClick={() => toggleStep(currentStep + 1)}>
            Não tenho interesse
          </FormButton>
        </div>
        <div
          className={`${isUpgrade === true ? "flex" : "hidden"} flex-col gap-16`}>
          <p className='text-center text-2xl font-light'>
            Selecione drinks com whisky que irão na chopeira
          </p>
          <ul className='flex flex-wrap mx-auto max-w-[560px] gap-8 justify-center'>
            {["HighBall de Maracujá", "Whisky & Coke Honey Lemonade"].map(
              (label, index) => (
                <li key={`${index}-${label}`}>
                  <CheckBoxInput
                    id={`option-${index + 1}`}
                    label={label}
                    value={label}
                    {...register("choppWhiskyDrinksOptions")}
                    onChange={() => {
                      handleCheckboxChange(label);
                    }}
                  />
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
      {errors.choppWhiskyDrinksOptions && (
        <p className='text-light-yellow mx-auto'>
          {errors.choppWhiskyDrinksOptions.message as string}
        </p>
      )}
    </FormStep>
  );
};
