import express from "express"
import { saleController } from "../controllers/sale.controller.js";
import { saleSchema, saleSchemaUpdate } from "../schemas/sale.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', saleController.getAll);
router.get('/:id',validateId, saleController.getById);
router.post('/', validateSchema(saleSchema), saleController.create);
router.put('/:id', validateId, validateSchema(saleSchemaUpdate), saleController.update);
router.delete('/:id', validateId, saleController.delete);

export default router;