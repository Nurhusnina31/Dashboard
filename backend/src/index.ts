import "dotenv/config";

import express from "express";
import cors from "cors";

import activityLogRoutes from "./routes/activityLog.routes";
import authRoutes from "./routes/auth.routes";
import deviceRoutes from "./routes/device.routes";
import notificationRoutes from "./routes/notification.routes";
import readingRoutes from "./routes/reading.routes";
import userRoutes from "./routes/user.routes";
import thresholdRoutes from "./routes/threshold.routes";

import { errorHandler } from "./middleware/error.middleware";

const app = express();

const PORT = process.env.PORT || 5001;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Air Quality Monitoring API is running",
  });
});

/**
 * Authentication routes
 */
app.use("/api/auth", authRoutes);
app.use("/api/activity-logs", activityLogRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/users", userRoutes);

/**
 * Device routes
 */
app.use("/api/devices", deviceRoutes);

/**
 * Reading routes
 */
app.use("/api/readings", readingRoutes);

/**
 * Threshold routes
 */
app.use("/api/thresholds", thresholdRoutes);

/**
 * Global error handler
 */
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
