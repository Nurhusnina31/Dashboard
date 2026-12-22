import { useEffect, useMemo, useRef, type ReactNode } from "react";
import type { Reading } from "../../services/reading.service";
import type { ThresholdBand } from "../../services/threshold.service";
import { toReadingNumber } from "../../utils/reading.utils";
import { thresholdColor } from "../../utils/thresholdColors";

const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const sectorWidth = (2 * Math.PI) / directions.length;
const size = 420;
const center = size / 2;
const radius = 148;

type RoseChartProps = {
  title: string;
  readings: Reading[];
  bands: ThresholdBand<string>[];
  metric: "windSpeed" | "aqi";
  legend: ReactNode;
};

function groupReadings(readings: Reading[], bands: ThresholdBand<string>[], metric: RoseChartProps["metric"]) {
  const counts = directions.map(() => bands.map(() => 0));
  let total = 0;
  let outsideBands = 0;

  for (const reading of readings) {
    const direction = toReadingNumber(reading.windDirection);
    const speed = toReadingNumber(reading.windSpeed);
    const value = toReadingNumber(reading[metric]);
    if (direction === null || direction < 0 || direction > 360 || speed === 0 ||
      value === null || value < 0) continue;

    const band = bands.findIndex(({ minInclusive, maxExclusive }) =>
      value >= minInclusive && (maxExclusive === null || value < maxExclusive),
    );
    if (band < 0) {
      outsideBands++;
      continue;
    }

    // Center each 22.5-degree sector on its compass direction.
    const sector = Math.round(direction / (360 / directions.length)) % directions.length;
    counts[sector][band]++;
    total++;
  }

  return { counts, total, outsideBands };
}

export default function RoseChart({ title, readings, bands, metric, legend }: RoseChartProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { counts, total, outsideBands } = useMemo(
    () => groupReadings(readings, bands, metric),
    [readings, bands, metric],
  );
  const isSpeed = metric === "windSpeed";

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context || total === 0) return;

    context.setTransform(2, 0, 0, 2, 0, 0);
    context.clearRect(0, 0, size, size);
    const highestShare = Math.max(...counts.map((values) =>
      (values.reduce((sum, count) => sum + count, 0) / total) * 100,
    ));
    const tick = Math.ceil(highestShare / 4);
    const maxShare = tick * 4;

    context.strokeStyle = "#dbe4ef";
    context.fillStyle = "#475569";
    context.font = "12px system-ui";
    context.textBaseline = "middle";

    for (let ring = 1; ring <= 4; ring++) {
      const ringRadius = (radius * ring) / 4;
      context.beginPath();
      context.arc(center, center, ringRadius, 0, 2 * Math.PI);
      context.stroke();
    }

    directions.forEach((direction, index) => {
      const angle = index * sectorWidth - Math.PI / 2;
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      context.beginPath();
      context.moveTo(center, center);
      context.lineTo(center + x * radius, center + y * radius);
      context.stroke();
      context.textAlign = "center";
      context.fillText(direction, center + x * (radius + 25), center + y * (radius + 25));

      let innerRadius = 0;
      counts[index].forEach((count, bandIndex) => {
        if (!count) return;
        const outerRadius = innerRadius + (count / total) * (100 / maxShare) * radius;
        const start = angle - sectorWidth * 0.34;
        const end = angle + sectorWidth * 0.34;
        context.fillStyle = thresholdColor(bands[bandIndex].status, bandIndex, isSpeed);
        context.beginPath();
        context.arc(center, center, outerRadius, start, end);
        context.arc(center, center, innerRadius, end, start, true);
        context.closePath();
        context.fill();
        innerRadius = outerRadius;
      });
      context.fillStyle = "#475569";
    });

    context.textAlign = "center";
    for (let ring = 1; ring <= 4; ring++) {
      const label = `${ring * tick}%`;
      const x = center + 19;
      const y = center - (radius * ring) / 4;
      context.lineWidth = 3;
      context.strokeStyle = "#ffffff";
      context.strokeText(label, x, y);
      context.fillText(label, x, y);
    }
  }, [bands, counts, isSpeed, total]);

  return (
    <section className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-700">{title}</h2>
      <p className="mt-1 text-xs text-slate-500">
        {isSpeed ? "Wind speed" : "AQI"} by wind direction today
      </p>
      {total > 0 ? (
        <canvas
          ref={canvas}
          width={size * 2}
          height={size * 2}
          className="mx-auto block aspect-square w-full max-w-[340px]"
          role="img"
          aria-label={`${title}. Share of ${total} readings within the configured bands by compass direction.`}
        />
      ) : (
        <p className="grid min-h-56 place-items-center text-center text-sm text-slate-500">
          {bands.length ? "No readings with a matching band and wind direction today." : "Threshold bands are required to plot this chart."}
        </p>
      )}
      <div className="mt-auto pt-3">{legend}</div>
      {bands.length > 0 && outsideBands > 0 && (
        <p className="mt-2 text-xs text-slate-500">Outside configured bands: {outsideBands}</p>
      )}
    </section>
  );
}
