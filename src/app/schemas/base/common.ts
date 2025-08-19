import { z } from "zod";

export const VALIDATION = {
  EMAIL: z.string().email(),
  PASSWORD: z.string().min(8),
  CPF: z.string().regex(/^\d{11}$/, 'CPF deve conter 11 dígitos numéricos'),
};