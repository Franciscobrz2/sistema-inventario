import { z } from "zod";

export const clientSchema = z.object({
    name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.string().email("Debe ser un email valido"),
    phone: z.string().min(10, "El telefono debe tener al menos 10 caracteres")
})

export const clientSchemaUpdate = clientSchema.partial();