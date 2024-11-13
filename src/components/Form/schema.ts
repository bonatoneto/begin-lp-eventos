import { isValidCPF } from "utils/CPFValidator";
import { normalizeCPF, normalizePhoneNumber } from "utils/masks";
import { z } from "zod";

export const step1Schema = z.object({})

export const step2Schema = z.object({
  name: z
    .string()
    .min(1, "Informe seu nome")
    .min(4, "Seu nome deve ter no mínimo 4 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "O nome deve conter apenas letras"),
  cpf: z 
    .string()
    .min(1, "Informe seu CPF")
    .transform(normalizeCPF)
    .refine((cpf) => isValidCPF(cpf), {
      message: "CPF inválido. Verifique o número e tente novamente"
    }),
  tel: z
    .string()
    .min(1, "Por favor, informe um número para contato")
    .transform(normalizePhoneNumber)
    .refine(
      (tel) => /^\(\d{2}\) \d{4,5}-\d{4}$/.test(tel), { 
        message: "Número de telefone inválido"
      }
    ),
});

export const step3Schema = z.object({
  date: z.string().min(1, "Por favor, informe o dia do evento"),
  city: z.string().min(1, "Informe em qual cidade será o evento"),
  local: z.string().min(1, "Informe o local do evento"),
  hour: z.string().min(1, "informe a hora que será realizado o evento")
})

export const step4Schema = z.object({
  choppDrinksOptions: z
    .array(z.string())
    .max(3, "Você pode selecionar no máximo 3 opções")
    .min(1, "Selecione ao menos 1 opção."),
})

export const step5Schema = z.object({
  choppWhiskyDrinksOptions: z
    .array(z.string())
    .min(1, "Selecione ao menos 1 opção")
})

export const step6Schema = z.object({
  cocktailDrinksOptions: z
    .array(z.string())
    .min(1, "Selecione ao menos 1 opção")
    .max(2, "Você pode selecionar no máximo 2 opções")
})

export const step7Schema = z.object({})

export const step8Schema = z.object({})


export const formSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema);