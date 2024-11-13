"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStepForm } from "hooks/useStepForm";
import { FormProvider, useForm } from "react-hook-form";
import type { FormValues } from "./Form/type";
import axios from "axios";

export function Form() {
  const { currentComponent, toggleStep, currentStep, currentSchemaValidation } =
    useStepForm();

  const methods = useForm<FormValues>({
    resolver: zodResolver(currentSchemaValidation),
    mode: "onSubmit",
  });

  const StepComponent = React.cloneElement(currentComponent, {
    toggleStep,
    currentStep,
    ...methods,
  });

  // const data = methods.getValues() as FormValues;

  function onSubmitForm() {
    toggleStep(currentStep + 1);
    const formData = methods.getValues();

    try {
      axios.post("https://webhook-n8n.obra.ag/webhook/begin-evento", formData);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmitForm)}
        id='form'
        className='relative bg-dark-red h-screen font-red-hat-display text-red-light'>
        {StepComponent}
      </form>
    </FormProvider>
  );
}
