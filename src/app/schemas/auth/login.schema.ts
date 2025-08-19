import { z } from "zod";
import { VALIDATION } from "../base/common";

export const loginSchema = z
  .object({
    cpf: VALIDATION.CPF,
    password: VALIDATION.PASSWORD,
  })
  .strict();

export type LoginRequestBody = z.infer<typeof loginSchema>;