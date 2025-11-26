import express from "express"
import { movementReasonController } from "../controllers/movement_reason.controller.js";
import { movementReasonSchema, movementReasonSchemaUpdate } from "../schemas/movement_reason.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', movementReasonController.getAll);
router.get('/:id',validateId, movementReasonController.getById);
router.post('/', validateSchema(movementReasonSchema), movementReasonController.create);
router.put('/:id', validateId, validateSchema(movementReasonSchemaUpdate), movementReasonController.update);
router.delete('/:id', validateId, movementReasonController.delete);

export default router;