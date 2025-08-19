import { ZodObject } from "zod";
import { ValidationError } from "../../../shared/exceptions";

export async function validateSchema<T>(data: T, schema: ZodObject<any>): Promise<T> {
  const parsed = await schema.strict().safeParseAsync(data);
  if (!parsed.success) {
    const message = "Os dados fornecidos não correspondem ao formato esperado. Em caso de dúvidas, entre em contato com o suporte.";
    throw new ValidationError(message, parsed.error.issues);
  }
  return parsed.data as T;
}