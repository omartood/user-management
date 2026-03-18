import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";
import * as adminService from "../services/admin.service";
import { logActivity } from "../utils/index";
import type { PaginationInput, UpdateUserInput } from "../validators/user.validator";

export async function getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const query = req.query as unknown as PaginationInput;
    const result = await userService.listUsers(req.user!, query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function updateUserRole(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const body = req.body as UpdateUserInput;
    const user = await userService.updateUser(id, body, req.user!);
    
    // Log explicit role updates
    if (body.role) {
      await logActivity(id, "Update User Role", `Assigned role ${body.role} by Admin ${req.user!.id} (${req.user!.email})`);
    }
    
    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    await userService.deleteUser(id, req.user!);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function getUserActivities(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const query = req.query as unknown as PaginationInput;
    const activities = await adminService.getUserActivities(id, query);
    res.json(activities);
  } catch (err) {
    next(err);
  }
}
