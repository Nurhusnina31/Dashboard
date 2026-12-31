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

  // Map Oizom keys to stored measurements and keep missing values null.
  const readingData: Prisma.ReadingUncheckedCreateInput = {
    deviceId: device.id,
    recordedAt: toDate(data.t),
    pm25: toNumber(data.p1),
    pm10: toNumber(data.p2),
    pm1: toNumber(data.p3),
    pm100: toNumber(data.p4),
    co: toNumber(data.g2),
    no2: toNumber(data.g3),
    o3: toNumber(data.g5),
    so2: toNumber(data.g8),
    no: toNumber(data.g7),
    h2s: toNumber(data.g6),
    co2: toNumber(data.g1),
    ch4: toNumber(data.v4),
    tvoc: toNumber(data.v2),
    uvIndex: toNumber(data.uv),
    rain: toNumber(data.rain),
    light: toNumber(data.light),
    leq: toNumber(data.leq),
    lmin: toNumber(data.lmin),
    lmax: toNumber(data.lmax),
    batteryLevel: toNumber(data.bs),

    temperature: toNumber(data.temp),
    humidity: toNumber(data.hum),
    pressure: toNumber(data.pr),
    windSpeed: toNumber(data.ws),
    windDirection: toNumber(data.wd),

    aqi: toNumber(oizomData.aqi) ?? toNumber(data.aqi),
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
