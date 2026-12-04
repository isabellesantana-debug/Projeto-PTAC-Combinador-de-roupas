
import { z } from "zod";

export const roupaSchema = z.object({
    nome: z.string().trim().min(1, "O nome é obrigatório"),
    categoria: z.string().trim().min(1, "A categoria é obrigatória"),
    tipo: z.string().trim().min(1, "O tipo é obrigatório"),
    cor: z.string().trim().min(1, "A cor é obrigatória"),
    estampa: z.string().trim().optional(),
    descricao: z.string().optional(),
    imagemUrl: z.string().optional(),
    indisponivel: z.boolean().optional(),
    motivoIndisponibilidade: z.string().optional()
});

export const atualizarRoupaSchema = roupaSchema;

export const patchRoupaSchema = roupaSchema.partial().refine(
    dados => Object.keys(dados).length > 0,
    "Informe pelo menos um campo para atualizar"
);
