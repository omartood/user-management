import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { validateBody } from "../middleware";
import { registerSchema, loginSchema, refreshSchema } from "../validators/auth.validator";

const router = Router();

router.post("/register", validateBody(registerSchema), authController.register);
router.post("/login", validateBody(loginSchema), authController.login);
router.post("/refresh", validateBody(refreshSchema), authController.refresh);
router.post("/logout", authController.logout);

export default router;
