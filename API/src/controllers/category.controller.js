import { categoryService } from "../service/category.service.js";

export const categoryController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const category = await categoryService.getAll(filter);
            res.json(category);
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
            const { filter} = req.query;
            const category = await categoryService.getById(id, filter);
            res.json(category); 
        } catch (err) {
            if(err.message.includes("La categoria no existe")){
                return res.status(404).json({
                    success: false,
                    message: err.message,
                    error: err.stack
                })
            }
            console.log(err, err.stack) 
        }
    },
    create: async (req, res) => {
        try {
            const { name, author_id } = req.body;
            const category = await categoryService.create({ name, author_id });
            res.json(category);
        } catch (err) {
            if(err.message.includes("El autor no existe")){
                return res.status(404).json({
                    success: false,
                    message: err.message,
                    error: err.stack
                })
            }
            return res.status(500).json({
                success: false,
                message: err.message,
                error: err.stack
            })
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, author_id } = req.body;
            const client = await categoryService.update(id, { name, author_id });
            res.json(client);
        } catch (err) {
            if(err.message.includes("El autor no existe")){
                return res.status(404).json({
                    success: false,
                    message: err.message,
                    error: err.stack
                })
            }
            return res.status(500).json({
                success: false,
                message: err.message,
                error: err.stack
            })
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            const client = await categoryService.delete(id);
            res.json(client);
        } catch (err) {
            if(err.message.includes("La categoria no existe")){
                return res.status(404).json({
                    success: false,
                    message: err.message,
                    error: err.stack
                })
            }
            return res.status(500).json({
                success: false,
                message: err.message,
                error: err.stack
            })
        }
    }
    
}