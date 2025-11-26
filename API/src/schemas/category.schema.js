import { z } from "zod";

export const categorySchema = z.object({
    name: z.string().min(3, "La categoria debe tener al menos 3 caracteres"),
    author_id: z.string().uuid("El id debe ser un uuid valido")
})

export const categorySchemaUpdate = categorySchema.partial();