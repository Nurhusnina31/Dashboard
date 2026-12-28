import { Router } from "express";
import { z } from "zod";
import { authenticate, authorize } from "../middleware/auth.middleware";
import { getActivityLogs } from "../services/activityLog.service";

const router = Router();
const querySchema = z.object({
  search: z.string().trim().max(255).optional(),
  role: z.enum(["Admin", "User"]).optional(),
  module: z.enum(["Authentication", "Profile", "User Management", "Devices", "Report"]).optional(),
  status: z.enum(["Success", "Failed"]).optional(),
  date: z.iso.date().optional(),
  user: z.uuid().optional(),
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
});

router.get("/", authenticate, authorize(["admin"]), async (req, res, next) => {
  const query = querySchema.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ success: false, message: "Invalid activity log filters." });
    return;
  }

  try {
    res.json({ success: true, data: await getActivityLogs(query.data) });
  } catch (error) {
    next(error);
  }
});

export default router;
