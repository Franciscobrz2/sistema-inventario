import express from "express"
import { categoryController } from "../controllers/category.controller.js";
import { categorySchema, categorySchemaUpdate } from "../schemas/category.schema.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
const router = express.Router();

router.get('/', categoryController.getAll);
router.get('/:id',validateId, categoryController.getById);
router.post('/', validateSchema(categorySchema), categoryController.create);
router.put('/:id', validateId, validateSchema(categorySchemaUpdate), categoryController.update);
router.delete('/:id', validateId, categoryController.delete);

export default router;