import { inventoryMovementService } from "../service/inventory_movement.service.js";

export const inventoryMovementController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const inventoryMovements = await inventoryMovementService.getAll(filter);
            res.json(inventoryMovements);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const inventoryMovement = await inventoryMovementService.getById(id, filter);
            res.json(inventoryMovement);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { type, quantity, notes, author_id, product_id, reason_id } = req.body;
            const newInventoryMovement = await inventoryMovementService.create({ type, quantity, notes, author_id, product_id, reason_id });
            res.status(201).json({ success: true, data: newInventoryMovement });
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ success: false, message: "Error interno del servidor.", error: err.message });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { type, quantity, notes, author_id, product_id, reason_id } = req.body;
            const inventoryMovement = await inventoryMovementService.update(id, { type, quantity, notes, author_id, product_id, reason_id });
            res.json(inventoryMovement);
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ success: false, message: "Error interno del servidor.", error: err.message });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const inventoryMovement = await inventoryMovementService.delete(id);
            res.json(inventoryMovement);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}