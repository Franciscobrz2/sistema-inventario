import * as z from "zod";

// Creamos una base para la contraseña para no repetir código
const passwordSchema = z.string()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
    .regex(/[a-z]/, { message: "La contraseña debe contener al menos una letra minúscula" })
    .regex(/[A-Z]/, { message: "La contraseña debe contener al menos una letra mayúscula" })
    .regex(/[0-9]/, { message: "La contraseña debe contener al menos un número" })
    .regex(/[^a-zA-Z0-9]/, { message: "La contraseña debe contener al menos un símbolo especial" })
;

export const userSchema = z
  .object({
    name: z.string()
    .min(3, {message: "El nombre de usuario debe tener al menos 3 caracteres"})
    .max(20,{message: "El nombre de usuario debe tener al menos 20 caracteres"})
    .regex(/^[a-zA-Z0-9_]+$/, { message: "El nombre de usuario debe ser alfanumérico" }),
    email: z.string()
    .min(3,{message: "El email debe tener al menos 3 caracteres"})
    .max(60,{message: "El email debe tener al menos 60 caracteres"})
    .email({message: "El email debe ser válido"}),
    password: passwordSchema, // Usamos el esquema de contraseña definido arriba
  })

export const userUpdateSchema = z.object({
    name: z.string().min(3, {message: "El nombre de usuario debe tener al menos 3 caracteres"}).optional(),
    email: z.string().email({message: "El email debe ser válido"}).optional(),
    // Hacemos que el esquema complejo de contraseña también sea opcional para la actualización
    password: passwordSchema.optional(),
});