import { useFormContext } from "react-hook-form";
import { FormStep } from "./formStep";
import type { FormStepProps } from "./type";
import { Input } from "components/Inputs/input";
import { normalizeCPF, normalizePhoneNumber } from "utils/masks";

export function FormStep2({ toggleStep, currentStep }: FormStepProps) {
  const { register, setValue } = useFormContext();

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maskedCPF = normalizeCPF(e.target.value);
    setValue("cpf", maskedCPF);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maskedPhone = normalizePhoneNumber(e.target.value);
    setValue("tel", maskedPhone);
  };

  return (
    <FormStep currentStep={currentStep} toggleStep={toggleStep}>
      <h3 className='text-2xl md:text-5xl font-bold text-center'>
        Fale um pouco sobre você
      </h3>
      <div className='flex flex-col gap-6 w-full max-w-[400px]'>
        <div>
          <Input
            id='name'
            label='Qual seu nome?'
            placeholder='Nome completo'
            type='text'
            {...register("name")}
          />
        </div>
        <div>
          <Input
            id='cpf'
            label='Digite seu CPF'
            placeholder='000.000.000-00'
            type='text'
            {...register("cpf", {
              onChange: handleCPFChange
            })}
          />
        </div>
        <div>
          <Input
            id='tel'
            label='E o seu número do WhatsApp'
            placeholder='(00) 00000-0000'
            type='tel'
            {...register("tel", {
              onChange: handlePhoneChange
            })}
          />
        </div>
      </div>
    </FormStep>
  );
}
