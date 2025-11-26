import express from "express"
import { inventoryMovementController } from "../controllers/inventory_movement.controller.js";
import { inventoryMovementSchema, inventoryMovementSchemaUpdate } from "../schemas/inventory_movement.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', inventoryMovementController.getAll);
router.get('/:id',validateId, inventoryMovementController.getById);
router.post('/', validateSchema(inventoryMovementSchema), inventoryMovementController.create);
router.put('/:id', validateId, validateSchema(inventoryMovementSchemaUpdate), inventoryMovementController.update);
router.delete('/:id', validateId, inventoryMovementController.delete);

export default router;