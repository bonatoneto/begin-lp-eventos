import type { z } from "zod";
import type { formSchema } from "./schema";

export interface FormStepProps {
  toggleStep: (index: number, event?: React.FormEvent<HTMLFormElement>) => void;
  currentStep: number
  children?: React.ReactNode
  isUpgrade?: boolean
  showUpgradeForm?: () => void
}

export type FormValues = z.infer<typeof formSchema>;