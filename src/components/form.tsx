"use client";

import { useForm } from "hooks/useForm";
import React from "react";

export function Form() {
  const { currentComponent, toggleStep, currentStep } = useForm();
  const StepComponent = React.cloneElement(currentComponent, {
    toggleStep,
    currentStep
  });

  return (
    <section id="form" className='relative bg-dark-red h-screen font-red-hat-display text-red-light'>
      {StepComponent}
    </section>
  );
}
