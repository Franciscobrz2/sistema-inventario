import { z } from "zod";

export const inventoryMovementSchema = z.object({
    type: z.enum(['IN', 'OUT'], 'El tipo debe ser IN o OUT'),
    quantity: z.number().min(1, 'La cantidad debe ser mayor a 0'),
    notes: z.string().max(255, 'El motivo debe tener menos de 255 caracteres'),
    author_id: z.string().min(1, 'El autor debe ser un usuario'),
    product_id: z.string().min(1, 'El producto debe ser un producto'),
    reason_id: z.string().min(1, 'El motivo debe ser un motivo')
})

export const inventoryMovementSchemaUpdate = inventoryMovementSchema.partial();