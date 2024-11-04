export interface FormStepProps {
  toggleStep: (index: number, event?: React.FormEvent<HTMLFormElement>) => void;
  currentStep: number
  children?: React.ReactNode
}