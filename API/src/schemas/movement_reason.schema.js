import { z } from "zod";

export const movementReasonSchema = z.object({
    type: z.enum(['IN', 'OUT'], 'El tipo debe ser IN o OUT'),
    name: z.string().min(1, 'El nombre debe ser un string'),
    author_id: z.string().min(1, 'El autor debe ser un usuario')
})

export const movementReasonSchemaUpdate = movementReasonSchema.partial();