import { z } from "zod";

export const supplierSchema = z.object({
    name: z.string().min(1, 'El nombre debe ser un string'),
    phone: z.string().min(1, 'El teléfono debe ser un string'),
    address: z.string().min(1, 'La dirección debe ser un string'),
    email: z.string().min(1, 'El correo debe ser un string'),
})

export const supplierSchemaUpdate = supplierSchema.partial();