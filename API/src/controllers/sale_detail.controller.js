import { saleDetailService } from "../service/sale_detail.service.js";

export const saleDetailController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const saleDetails = await saleDetailService.getAll(filter);
            res.json(saleDetails);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const saleDetail = await saleDetailService.getById(id, filter);
            res.json(saleDetail);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { sale_id, product_id, quantity, price_unit, subtotal } = req.body;
            const newSaleDetail = await saleDetailService.create({ sale_id, product_id, quantity, price_unit, subtotal });
            res.status(201).json({ success: true, data: newSaleDetail });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { sale_id, product_id, quantity, price_unit, subtotal } = req.body;
            const saleDetail = await saleDetailService.update(id, { sale_id, product_id, quantity, price_unit, subtotal });
            res.json(saleDetail);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const saleDetail = await saleDetailService.delete(id);
            res.json(saleDetail);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}