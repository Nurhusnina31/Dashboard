const speedColors = [
  "#1d4ed8", "#3b82f6", "#38bdf8", "#22d3ee", "#5eead4", "#bef264",
  "#fde047", "#fcd34d", "#fb923c", "#f97316", "#f87171", "#ef4444", "#b91c1c",
];

const statusColors: Record<string, string> = {
  Good: "#047857",
  Moderate: "#4338ca",
  Unhealthy: "#fcd34d",
  "Very Unhealthy": "#b91c1c",
  Dangerous: "#0f172a",
};

export function thresholdColor(status: string, index: number, isSpeed: boolean) {
  return isSpeed
    ? speedColors[Math.min(index, speedColors.length - 1)]
    : (statusColors[status] ?? "#e2e8f0");
}
