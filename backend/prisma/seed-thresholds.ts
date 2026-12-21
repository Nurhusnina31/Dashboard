import type { Prisma } from "../generated/prisma/client";
import prisma from "../src/config/prisma";

const statuses = ["Good", "Moderate", "Unhealthy", "Very Unhealthy", "Dangerous"];
type Boundaries = [number, number, number, number, number, number | null];

// These bands are dashboard test data. Use verified standards for live readings.
const developmentThresholds: Record<string, Boundaries> = {
  aqi: [0, 51, 101, 201, 301, 501],
  no2: [0, 81, 201, 1131, 2261, 3001],
  co: [0, 2, 4, 6, 8, null],
  so2: [0, 10, 20, 30, 40, null],
  pm25: [0, 10, 20, 30, 40, null],
  pm10: [0, 20, 40, 60, 80, null],
  o3: [0, 10, 20, 30, 40, null],
  co2: [0, 400, 600, 800, 1000, null],
  nh3: [0, 1, 2, 3, 4, null],
  h2s: [0, 0.25, 0.5, 0.75, 1, null],
  temperature: [-50, 30, 35, 40, 45, null],
};

async function seedThresholds() {
  const bands: Prisma.ParameterThresholdCreateManyInput[] = Object.entries(developmentThresholds).flatMap(
    ([parameterKey, [first, second, third, fourth, fifth, last]]) => {
      const lowerBounds = [first, second, third, fourth, fifth];
      const upperBounds = [second, third, fourth, fifth, last];
      const standardKey = parameterKey === "aqi" ? "development-aqi" : "development-parameters";

      return lowerBounds.map((minInclusive, index) => ({
        parameterKey,
        standardKey,
        minInclusive,
        maxExclusive: upperBounds[index],
        status: statuses[index],
      }));
    },
  );

  // Development speed bins follow the reference scale in m/s.
  const windBoundaries = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  windBoundaries.slice(0, -1).forEach((minInclusive, index) => {
    const maxExclusive = windBoundaries[index + 1];
    bands.push({
      parameterKey: "windSpeed",
      standardKey: "development-wind-speed",
      minInclusive,
      maxExclusive,
      status: `${minInclusive} to < ${maxExclusive}`,
      unit: "m/s",
    });
  });
  // Insert only missing development bands and keep previously saved values.
  const result = await prisma.parameterThreshold.createMany({
    data: bands,
    skipDuplicates: true,
  });

  console.log(`Inserted ${result.count} of ${bands.length} development threshold bands.`);
}

seedThresholds()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
