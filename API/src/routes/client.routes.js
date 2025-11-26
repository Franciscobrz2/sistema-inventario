import express from "express"
import { clientController } from "../controllers/client.controller.js";
import { clientSchema, clientSchemaUpdate } from "../schemas/client.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', clientController.getAll);
router.get('/:id',validateId, clientController.getById);
router.post('/', validateSchema(clientSchema), clientController.create);
router.put('/:id', validateId, validateSchema(clientSchemaUpdate), clientController.update);
router.delete('/:id', validateId, clientController.delete);

export default router;