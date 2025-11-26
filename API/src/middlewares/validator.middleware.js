import { z } from "zod";
export const validateSchema = (schema) => (req, res, next) => { 
    const result = schema.safeParse(req.body);

    if (!result.success) {
        // const formattedErrors = result.error.flatten(err => ({
        //     path: err.path.join('.'),
        //     message: err.message,
        //     code: err.code
        // }));
        const flat = result.error.flatten();

        const formattedErrors = Object.entries(flat.fieldErrors).map(([field, messages]) => ({
            field,
            messages
        }));

        

        return res.status(400).json({
            success: false,
            errors: formattedErrors
        });
    }

    req.validatedData = result.data; // opcional
    next();
};

export const validateId = (req, res, next) => {
    const id = req.params.id;
    const result = z.string().uuid().safeParse(id);
    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: 'El id es requerido y debe ser un uuid'
        });
    }
    next();
};