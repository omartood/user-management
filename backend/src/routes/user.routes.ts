import { Router } from "express";
import * as userController from "../controllers/user.controller";
import { authMiddleware, validateQuery, validateBody } from "../middleware";
import { paginationSchema, updateUserSchema } from "../validators/user.validator";

const router = Router();

router.use(authMiddleware);

router.get("/me", userController.getMe);
router.get("/", validateQuery(paginationSchema), userController.listUsers);
router.get("/:id", userController.getUserById);
router.patch("/:id", validateBody(updateUserSchema), userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
