import { saleService } from "../service/sale.service.js";

export const saleController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const sales = await saleService.getAll(filter);
            res.json(sales);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const sale = await saleService.getById(id, filter);
            res.json(sale);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { date, client_id, author_id } = req.body;
            const newSale = await saleService.create({ date, client_id, author_id });
            res.status(201).json({ success: true, data: newSale });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { date, client_id, author_id } = req.body;
            const sale = await saleService.update(id, { date, client_id, author_id });
            res.json(sale);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const sale = await saleService.delete(id);
            res.json(sale);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}