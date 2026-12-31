import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth.middleware";
import { getNotifications, markNotificationsRead } from "../services/notification.service";
import { UnauthorizedError } from "../utils/errors";

const router = Router();
// All notification routes use the authenticated account as the recipient.
router.use(authenticate);

router.get("/", async (req, res) => {
  if (!req.user) throw new UnauthorizedError();
  res.json({ success: true, data: await getNotifications(req.user.userId, req.user.role) });
});

router.put("/read", async (req, res) => {
  if (!req.user) throw new UnauthorizedError();
  await markNotificationsRead(req.user.userId);
  res.sendStatus(204);
});

router.put("/:id/read", async (req, res) => {
  if (!req.user) throw new UnauthorizedError();
  const id = z.uuid().safeParse(req.params.id);
  if (!id.success) {
    res.status(400).json({ success: false, message: "Invalid notification ID." });
    return;
  }
  await markNotificationsRead(req.user.userId, id.data);
  res.sendStatus(204);
});

export default router;
