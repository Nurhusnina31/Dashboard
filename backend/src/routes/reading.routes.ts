import { Router } from "express";

import { syncReading, getReadings } from "../controllers/reading.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";

const router = Router();

router.post("/sync/:deviceId", authenticate, syncReading);

// Get readings for a specific device
router.get("/device/:deviceId", authenticate, getReadings);

export default router;
