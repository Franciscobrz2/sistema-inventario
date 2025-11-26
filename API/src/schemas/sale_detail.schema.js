import { z } from "zod";

export const saleDetailSchema = z.object({
    sale_id: z.string().min(1, 'La venta debe ser una venta'),
    product_id: z.string().min(1, 'El producto debe ser un producto'),
    quantity: z.number().min(1, 'La cantidad debe ser un número'),
    price_unit: z.number().min(1, 'El precio unitario debe ser un número'),
    subtotal: z.number().min(1, 'El subtotal debe ser un número'),
})

export const saleDetailSchemaUpdate = saleDetailSchema.partial();