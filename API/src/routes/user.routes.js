import express from "express";
import { userController } from "../controllers/user.controller.js";
import { validateId, validateSchema } from "../middlewares/validator.middleware.js";
import { userSchema, userUpdateSchema } from "../schemas/user.schema.js";

const router = express.Router();

router.get('/', userController.getAll);
router.get('/:id', validateId,userController.getById);
router.post('/register', validateSchema(userSchema), userController.create);
router.put('/:id', validateId, validateSchema(userUpdateSchema), userController.update);
router.delete('/:id', validateId, userController.delete);

export default router;