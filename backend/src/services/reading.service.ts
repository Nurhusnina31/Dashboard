import { Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma";
import { fetchOizomReadings } from "./oizom.service";

// ---------------------------------------------------------
// Helper: safely convert Oizom values to numbers
// ---------------------------------------------------------

function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

// ---------------------------------------------------------
// Helper: convert Oizom timestamp to JavaScript Date
// ---------------------------------------------------------

function toDate(value: unknown): Date {
  const timestamp = Number(value);

  if (!Number.isFinite(timestamp)) {
    return new Date();
  }

  // If Oizom returns Unix seconds
  if (timestamp < 1_000_000_000_000) {
    return new Date(timestamp * 1000);
  }

  // If Oizom already returns milliseconds
  return new Date(timestamp);
}

// ---------------------------------------------------------
// Synchronize one device reading from Oizom- bring new reading into PostgreSQL
// ---------------------------------------------------------

export async function syncDeviceReading(deviceId: string, period: string) {
  // 1. Find OUR device in PostgreSQL
  const device = await prisma.device.findUnique({
    where: {
      id: deviceId,
    },
  });

  if (!device) {
    throw new Error("Device not found");
  }

  // 2. Make sure the device has an Oizom ID
  if (!device.oizomDeviceId) {
    throw new Error("This device does not have an Oizom device ID");
  }

  // 3. Fetch real data from Oizom
  const oizomData = await fetchOizomReadings(period, device.oizomDeviceId);

  // 4. Get Oizom sensor payload
  const data = oizomData?.payload?.d ?? {};

  // 5. Map Oizom data → from Reading model (other fields will be add later)
  const readingData = {
    deviceId: device.id,
    recordedAt: toDate(data.t),
    temperature: toNumber(data.temp),
    humidity: toNumber(data.hum),
    pressure: toNumber(data.pr),
    windSpeed: toNumber(data.ws),
    windDirection: toNumber(data.wd),

    aqi: toNumber(oizomData.aqi),
    aqiKey: oizomData.aqiKey ?? null,
    aqiMessage: oizomData.aqiMessage ?? null,

    rawValues: data as Prisma.InputJsonValue,
  };

  // 6. Save it into PostgreSQL
  const savedReading = await prisma.reading.create({
    data: readingData,
  });

  return savedReading;
}

// ---------------------------------------------------------
// Get readings for one device
// PostgreSQL → Backend / Frontend
// ---------------------------------------------------------

export async function getDeviceReadings(deviceId: string) {
  return prisma.reading.findMany({
    where: {
      deviceId,
    },

    orderBy: {
      recordedAt: "desc",
    },
  });
}
