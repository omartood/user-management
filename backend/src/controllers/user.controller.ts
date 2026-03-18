import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";
import type { UpdateUserInput, PaginationInput } from "../validators/user.validator";

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user!.id;
    const user = await userService.getMe(userId);
    if (!user) {
      res.status(404).json({ code: "NOT_FOUND", message: "User not found" });
      return;
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function listUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const query = req.query as unknown as PaginationInput;
    const result = await userService.listUsers(req.user!, query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id, req.user!);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const body = req.body as UpdateUserInput;
    const user = await userService.updateUser(id, body, req.user!);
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
