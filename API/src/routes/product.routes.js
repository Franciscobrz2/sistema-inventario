import express from "express"
import { productController } from "../controllers/product.controller.js";
import { productSchema, productSchemaUpdate } from "../schemas/product.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', productController.getAll);
router.get('/:id',validateId, productController.getById);
router.post('/', validateSchema(productSchema), productController.create);
router.put('/:id', validateId, validateSchema(productSchemaUpdate), productController.update);
router.delete('/:id', validateId, productController.delete);

export default router;