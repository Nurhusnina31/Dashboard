import { Request, Response } from "express";
import {
  syncDeviceReading,
  getDeviceReadings,
} from "../services/reading.service";

type ReadingParams = {
  deviceId: string;
};

export async function syncReading(req: Request<ReadingParams>, res: Response) {
  try {
    // Extract the deviceId from the request parameters
    // -deviceId is a value received from the request URL
    const { deviceId } = req.params;

    const period =
      typeof req.query.period === "string" ? req.query.period : "latest";

    const reading = await syncDeviceReading(deviceId, period);

    return res.status(200).json({
      success: true,
      message: "Reading synchronized successfully",
      data: reading,
    });
  } catch (error) {
    console.error("Reading sync error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to synchronize reading",
    });
  }
}

export async function getReadings(req: Request<ReadingParams>, res: Response) {
  try {
    const { deviceId } = req.params;

    const readings = await getDeviceReadings(deviceId);

    return res.status(200).json({
      success: true,
      data: readings,
    });
  } catch (error) {
    console.error("Get readings error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Unable to retrieve readings",
    });
  }
}
