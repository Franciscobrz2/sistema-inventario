import { z } from "zod";

export const saleSchema = z.object({
    client_id: z.string().min(1, 'El cliente debe ser un cliente'),
    author_id: z.string().min(1, 'El autor debe ser un autor'),
})

export const saleSchemaUpdate = saleSchema.partial();