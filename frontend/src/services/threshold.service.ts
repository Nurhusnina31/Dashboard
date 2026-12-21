import type { MetricKey, ReadingStatus } from "../data/mockDashboard";
import api from "./api";

export type ThresholdBand<Status extends string = ReadingStatus> = {
  status: Status;
  unit: string | null;
  averagingPeriodSeconds: number | null;
  minInclusive: number;
  maxExclusive: number | null;
};

export type ThresholdsByMetric = Partial<Record<MetricKey, ThresholdBand[]>>;

export function getThresholds(parameter: MetricKey, signal: AbortSignal): Promise<ThresholdBand[]>;
export function getThresholds(parameter: "windSpeed", signal: AbortSignal): Promise<ThresholdBand<string>[]>;
export async function getThresholds(parameter: MetricKey | "windSpeed", signal: AbortSignal) {
  // Match the standard keys used by the backend development seed.
  const standard = parameter === "aqi"
    ? "development-aqi"
    : parameter === "windSpeed"
      ? "development-wind-speed"
      : "development-parameters";
  const response = await api.get<{ data: ThresholdBand<string>[] }>("/thresholds", {
    params: { parameter, standard },
    signal,
  });

  return response.data.data;
}
