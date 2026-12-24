import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { createUser, getUsers, updateUser } from "../services/user.service";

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
  if (!req.user) {
    res.sendStatus(401);
    return;
  }
  const id = z.uuid().safeParse(req.params.id);
  const body = userUpdateBody.safeParse(req.body);
  if (!id.success || !body.success) {
    res.status(400).json({ success: false, message: "Check the user ID and account details." });
    return;
  }

  try {
    res.json({ success: true, data: await updateUser(req.user.userId, id.data, body.data) });
  } catch (error) {
    next(error);
  }
}

// Reuse the profile field rules and validate login credentials for new accounts.
const newUserBody = userUpdateBody.extend({
  email: z.string().trim().max(255).email(),
  password: z.string().min(12).refine((value) => Buffer.byteLength(value, "utf8") <= 72, {
    message: "Password must be at most 72 bytes.",
  }),
  role: z.enum(["user", "admin"]),
});

export async function addUser(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    res.sendStatus(401);
    return;
  }
  const body = newUserBody.safeParse(req.body);
  if (!body.success) {
    const issue = body.error.issues[0];
    const field = issue.path.join(".");
    res.status(400).json({ success: false, message: field ? `${field}: ${issue.message}` : issue.message });
    return;
  }

  try {
    res.status(201).json({ success: true, data: await createUser(req.user.userId, body.data) });
  } catch (error) {
    next(error);
  }
}
