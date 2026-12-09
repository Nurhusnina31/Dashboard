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

          p1: 5.2,
          p2: 8.4,
          p3: 10.4,
          p4: 15.3,

          g1: 0.45,
          g2: 0.7,
          g3: 1.4,
          g5: 2.1,
          g8: 3.2,

          bs: 90,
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
