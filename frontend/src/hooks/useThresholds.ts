import { useEffect, useState } from "react";
import { metricInformation, type MetricKey } from "../data/mockDashboard";
import { getThresholds, type ThresholdBand, type ThresholdsByMetric } from "../services/threshold.service";

const metrics = (Object.keys(metricInformation) as MetricKey[]).filter((metric) => metric !== "windSpeed");

export function useThresholds(includeWindSpeed = false) {
  const [thresholds, setThresholds] = useState<ThresholdsByMetric>({});
  const [failedMetrics, setFailedMetrics] = useState<MetricKey[]>([]);
  const [windBands, setWindBands] = useState<ThresholdBand<string>[]>([]);
  const [windFailed, setWindFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadThresholds() {
      // Keep successful bands available if a different metric fails to load.
      const [results, [windResult]] = await Promise.all([
        Promise.allSettled(metrics.map((metric) => getThresholds(metric, controller.signal))),
        Promise.allSettled(includeWindSpeed ? [getThresholds("windSpeed", controller.signal)] : []),
      ]);
      if (controller.signal.aborted) return;

      const bands: ThresholdsByMetric = {};
      const failed: MetricKey[] = [];
      results.forEach((result, index) => {
        const metric = metrics[index];
        if (result.status === "fulfilled") {
          // H₂S readings use ppb, so only apply bands explicitly stored in ppb.
          bands[metric] = metric === "h2s"
            ? result.value.filter((band) => band.unit === metricInformation.h2s.unit)
            : result.value;
        } else {
          failed.push(metric);
        }
      });
      setThresholds(bands);
      setFailedMetrics(failed);
      setWindBands(windResult?.status === "fulfilled" ? windResult.value : []);
      setWindFailed(windResult?.status === "rejected");
      setIsLoading(false);
    }

    void loadThresholds();
    return () => controller.abort();
  }, [includeWindSpeed]);

  return { thresholds, failedMetrics, windBands, windFailed, isLoading };
}
