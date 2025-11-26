import { clientService } from "../service/client.service.js";

export const clientController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const client = await clientService.getAll(filter);
            res.json(client);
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
            const { filter } = req.query;
            const { id } = req.params;
            const client = await clientService.getById(id, filter);
            res.json(client); 
        } catch (err) {
            console.log(err, err.stack) 
        }
    },
    create: async (req, res) => {
        try {
            const { name, email, phone } = req.body;
            const client = await clientService.create({ name, email, phone });
            res.json(client);
        } catch (err) {
            console.log(err, err.stack)
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, email, phone } = req.body;
            const client = await clientService.update(id, { name, email, phone });
            res.json(client);
        } catch (err) {
            console.log(err, err.stack)
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            const client = await clientService.delete(id);
            res.json(client);
        } catch (err) {
            console.log(err, err.stack)
        }
    }
    
}