import { movementReasonService } from "../service/movement_reason.service.js";

export const movementReasonController = {
    getAll: async (req, res) => {
        try {
            const { filter } = req.query;
            const movementReasons = await movementReasonService.getAll(filter);
            res.json(movementReasons);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    getById: async (req, res) => {
        try {
            const { filter } = req.query;
            const { id } = req.params;
            const movementReason = await movementReasonService.getById(id, filter);
            res.json(movementReason);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    create: async (req, res) => {
        try {
            const { name } = req.body;
            const newMovementReason = await movementReasonService.create({ name });
            res.status(201).json({ success: true, data: newMovementReason });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params; 
            const { name } = req.body;
            const movementReason = await movementReasonService.update(id, { name });
            res.json(movementReason);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params; 
            const movementReason = await movementReasonService.delete(id);
            res.json(movementReason);
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Error interno del servidor." });
        }
    }

}