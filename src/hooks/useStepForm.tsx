"use client";

import { FormStep1 } from "components/Form/formStep1";
import { FormStep2 } from "components/Form/formStep2";
import { FormStep3 } from "components/Form/formStep3";
import { FormStep4 } from "components/Form/formStep4";
import { FormStep5 } from "components/Form/formStep5";
import { FormStep6 } from "components/Form/formStep6";
import { FormStep7 } from "components/Form/formStep7";
import { FormStep8 } from "components/Form/formStep8";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  step7Schema,
  step8Schema,
} from "components/Form/schema";
import { useState } from "react";

export function useStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isUpgrade, setUpgrade] = useState(false);

  const formComponents = [
    <FormStep1 key={0} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep2 key={1} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep3 key={3} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep4 key={4} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep5
      key={5}
      toggleStep={toggleStep}
      currentStep={currentStep}
      isUpgrade={isUpgrade}
      showUpgradeForm={showUpgradeForm}
    />,
    <FormStep6 key={6} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep7 key={7} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep8 key={8} />,
  ];

  function showUpgradeForm() {
    setUpgrade(!isUpgrade);
  }

  const schemas = [
    step1Schema,
    step2Schema,
    step3Schema,
    step4Schema,
    step5Schema,
    step6Schema,
    step7Schema,
    step8Schema
  ];

  function toggleStep(index: number, event?: React.FormEvent<HTMLFormElement>) {
    if (event) event.preventDefault();
    if (index < 0 || index >= formComponents.length) return;

    setCurrentStep(index);
  }

  const currentComponent = formComponents[currentStep];
  const currentSchemaValidation = schemas[currentStep];

  return {
    currentStep,
    currentComponent,
    toggleStep,
    formComponents,
    currentSchemaValidation,
    showUpgradeForm,
    isUpgrade,
  };
}
