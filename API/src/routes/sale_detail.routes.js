import express from "express"
import { saleDetailController } from "../controllers/sale_detail.controller.js";
import { saleDetailSchema, saleDetailSchemaUpdate } from "../schemas/sale_detail.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', saleDetailController.getAll);
router.get('/:id',validateId, saleDetailController.getById);
router.post('/', validateSchema(saleDetailSchema), saleDetailController.create);
router.put('/:id', validateId, validateSchema(saleDetailSchemaUpdate), saleDetailController.update);
router.delete('/:id', validateId, saleDetailController.delete);

export default router;