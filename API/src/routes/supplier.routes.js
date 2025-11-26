import express from "express"
import { supplierController } from "../controllers/supplier.controller.js";
import { supplierSchema, supplierSchemaUpdate } from "../schemas/supplier.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', supplierController.getAll);
router.get('/:id',validateId, supplierController.getById);
router.post('/', validateSchema(supplierSchema), supplierController.create);
router.put('/:id', validateId, validateSchema(supplierSchemaUpdate), supplierController.update);
router.delete('/:id', validateId, supplierController.delete);

export default router;