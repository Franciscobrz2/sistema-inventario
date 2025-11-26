import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(1, 'El nombre debe ser un string'),
    description: z.string().min(1, 'La descripción debe ser un string'),
    price: z.number().min(1, 'El precio debe ser un número'),
    sku: z.string().min(1, 'El sku debe ser un string'),
    quantity: z.number().min(1, 'La cantidad debe ser un número'),
    category_id: z.string().min(1, 'La categoría debe ser una categoría'),
    supplier_id: z.string().min(1, 'El proveedor debe ser un proveedor'),
    author_id: z.string().min(1, 'El autor debe ser un usuario')
})

export const productSchemaUpdate = productSchema.partial();