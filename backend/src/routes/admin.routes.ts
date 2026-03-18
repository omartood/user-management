import { Router } from "express";
import * as adminController from "../controllers/admin.controller";
import { authMiddleware, requireRole, validateQuery, validateBody } from "../middleware";
import { paginationSchema, updateUserSchema } from "../validators/user.validator";

const router = Router();

// Protect all admin routes: Require user authentication and ADMIN or MANAGER role
router.use(authMiddleware);
router.use(requireRole("ADMIN", "MANAGER"));

router.get("/users", validateQuery(paginationSchema), adminController.getAllUsers);
router.get("/users/:id/activities", validateQuery(paginationSchema), adminController.getUserActivities);
router.patch("/users/:id/role", validateBody(updateUserSchema), adminController.updateUserRole);
router.delete("/users/:id", adminController.deleteUser);

export default router;
