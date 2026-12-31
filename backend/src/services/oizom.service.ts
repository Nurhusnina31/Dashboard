const OIZOM_BASE_URL = process.env.OIZOM_API_BASE_URL;
const OIZOM_TOKEN = process.env.OIZOM_API_TOKEN;

if (!OIZOM_BASE_URL) {
  throw new Error("OIZOM_API_BASE_URL is not configured");
}

if (!OIZOM_TOKEN) {
  throw new Error("OIZOM_API_TOKEN is not configured");
}

// ---------------------------------------------------------
// Generic function for communicating with Oizom
// ---------------------------------------------------------

/**
 * Makes a request to the Oizom API
 * @param endpoint - The API endpoint to request
 * @returns A promise resolving to the JSON response
 */
async function requestOizom(endpoint: string) {
  const url = `${OIZOM_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    method: "GET",

    headers: {
      Authorization: `Bearer ${OIZOM_TOKEN}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      `Oizom API request failed (${response.status}): ${errorText}`,
    );
  }

  return response.json();
}

// ---------------------------------------------------------
// Fetch devices from Oizom
// ---------------------------------------------------------

export async function fetchOizomDevices() {
  const endpoint = process.env.OIZOM_DEVICES_ENDPOINT;

  if (!endpoint) {
    throw new Error("OIZOM_DEVICES_ENDPOINT is not configured");
  }

  return requestOizom(endpoint);
}

// ---------------------------------------------------------
// Fetch readings from Oizom
// ---------------------------------------------------------

export async function fetchOizomReadings(
  period: string,
  oizomDeviceId: string,
) {
  const useMock = process.env.OIZOM_USE_MOCK === "true";

  if (useMock) {
    return {
      deviceId: oizomDeviceId,

      payload: {
        d: {
          t: Math.floor(Date.now() / 1000),

          temp: 29.4,
          hum: 71,
          pr: 1012.3,

          ws: 2.4,
          wd: 180,

          // Use the supplied Oizom sample values in mock mode.
          p1: 33.6,
          p2: 56.93,
          p3: 31.68,
          p4: 58.65,
          g1: 456.54,
          g2: 0.53,
          g3: 1.68,
          g5: 29.19,
          g6: 4.94,
          g7: 0,
          g8: 7.76,
          v4: 0,
          v2: 33.53,
          uv: 4.07,
          rain: 0,
          light: 0,
          leq: 55.94,
          lmin: 52.16,
          lmax: 65.52,
          bs: 100,
        },
      },

      aqi: 135,
      aqiKey: "unhealthy",
      aqiMessage: "Mock Oizom development data",
    };
  }

  const endpointTemplate = process.env.OIZOM_READINGS_ENDPOINT;

  if (!endpointTemplate) {
    throw new Error("OIZOM_READINGS_ENDPOINT is not configured");
  }

  const endpoint = endpointTemplate
    .replace("{period}", encodeURIComponent(period))
    .replace("{deviceId}", encodeURIComponent(oizomDeviceId));

  return requestOizom(endpoint);
}
