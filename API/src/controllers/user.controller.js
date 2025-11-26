import { userService } from "../service/user.service.js";

export const userController = {
    getAll: async (_, res) => {
        try {
            const users = await userService.getAll();
            res.json(users);
        } catch (err) {
            console.log(err, err.stack)
            res.status(500).json({
                success: false,
                message: err.message,
                error: err.stack
            })
        }
    },
    getById: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await userService.getById(id);
            res.json(user);
        } catch (err) {
            console.log(err, err.stack)
        }
    },
    create: async (req, res) => {
        try {
            const { name, email, password } = req.body;
            const newUser = await userService.create({ name, email, password });
            res.status(201).json({ success: true, data: newUser });
        } catch (err) {
            // Si el error es porque el email ya existe, enviamos un 400
            if (err.message === "El email ya se encuentra registrado") {
                return res.status(400).json({ success: false, errors: [{ messages: "El email ya se encuentra registrado." }] });
            }
            // Para otros errores, usamos un 500
            console.error(err); // Es buena práctica loguear el error completo en el servidor
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; // El ID debe venir de los parámetros de la URL
            const { name, email, password } = req.body;
            const user = await userService.update(id, { name, email, password });
            res.json(user);
        } catch (err) {
            console.log(err, err.stack)
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; // El ID debe venir de los parámetros de la URL
            const user = await userService.delete(id);
            res.json(user);
        } catch (err) {
            console.log(err, err.stack)
        }
    }

}