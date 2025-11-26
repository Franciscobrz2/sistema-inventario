import { supplierService } from "../service/supplier.service.js";

export const supplierController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const suppliers = await supplierService.getAll(filter);
            res.json(suppliers);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const supplier = await supplierService.getById(id, filter);
            res.json(supplier);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { name, address, phone, email } = req.body;
            const newSupplier = await supplierService.create({ name, address, phone, email });
            res.status(201).json({ success: true, data: newSupplier });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { name, address, phone, email } = req.body;
            const supplier = await supplierService.update(id, { name, address, phone, email });
            res.json(supplier);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const supplier = await supplierService.delete(id);
            res.json(supplier);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}