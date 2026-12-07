import { Router } from "express";

import { syncReading } from "../controllers/reading.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";

const router = Router();

router.post("/sync/:deviceId", authenticate, syncReading);

export default router;
