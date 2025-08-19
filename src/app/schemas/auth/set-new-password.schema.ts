import { z } from "zod";
import { VALIDATION } from "../base/common";

export const setNewPasswordSchema = z
  .object({
    cpf: VALIDATION.CPF,
    password: VALIDATION.PASSWORD,
  })
  .strict();

export type SetNewPasswordRequest = z.infer<typeof setNewPasswordSchema>;