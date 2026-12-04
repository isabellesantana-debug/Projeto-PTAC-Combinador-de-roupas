
import { z } from "zod";

const objectIdSchema = z
    .string()
    .regex(/^[a-fA-F0-9]{24}$/, "Informe um ID válido");

export const combinacaoSchema = z.object({
    calcaId: objectIdSchema,
    blusaId: objectIdSchema
});
