import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { getUsers, updateUser } from "../services/user.service";

const userListQuery = z.object({
  search: z.string().trim().max(255).default(""),
  status: z.enum(["active", "inactive"]).optional(),
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
});

export async function listUsers(req: Request, res: Response, next: NextFunction) {
  const query = userListQuery.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ success: false, message: "Invalid user search, status, or page." });
    return;
  }

  try {
    res.json({ success: true, data: await getUsers(query.data) });
  } catch (error) {
    next(error);
  }
}

const userUpdateBody = z.object({
  fullName: z.string().trim().min(1).max(255),
  companyName: z.string().trim().max(255).transform((value) => value || null),
  organizationName: z.string().trim().max(255).transform((value) => value || null),
  contact: z.string().trim().max(64).transform((value) => value || null),
}).strict();

export async function editUser(req: Request, res: Response, next: NextFunction) {
  const id = z.uuid().safeParse(req.params.id);
  const body = userUpdateBody.safeParse(req.body);
  if (!id.success || !body.success) {
    res.status(400).json({ success: false, message: "Check the user ID and account details." });
    return;
  }

  try {
    res.json({ success: true, data: await updateUser(id.data, body.data) });
  } catch (error) {
    next(error);
  }
}
