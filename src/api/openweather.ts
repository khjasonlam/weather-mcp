import { OPENWEATHER_API_BASE, OPENWEATHER_API_KEY } from "../config.js";
import type {
  OpenWeatherCurrent,
  OpenWeatherForecast,
  OpenWeatherLocationParams,
} from "../types.js";

export type OpenWeatherApiResult<T> = { data: T | null; error: string | null };

/**
 * Make a request to the OpenWeatherMap API
 */
async function makeOpenWeatherRequest<T>(url: string): Promise<OpenWeatherApiResult<T>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `HTTP ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.message || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return { data: null, error: errorMessage };
    }
    return { data: (await response.json()) as T, error: null };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Error making OpenWeatherMap request:", errorMessage);
    return { data: null, error: errorMessage };
  }
}

/**
 * Build query string for OpenWeatherMap API
 */
function buildQuery(params: OpenWeatherLocationParams): string | null {
  const { city, coord } = params;
  if (city) {
    return `q=${encodeURIComponent(city)}`;
  } else if (coord) {
    return `lat=${coord.lat}&lon=${coord.lon}`;
  }
  return null;
}

/**
 * Get current weather from OpenWeatherMap
 */
export async function getCurrentWeather(
  params: OpenWeatherLocationParams
): Promise<OpenWeatherApiResult<OpenWeatherCurrent>> {
  if (!OPENWEATHER_API_KEY) {
    return { data: null, error: "API key not configured" };
  }

  const query = buildQuery(params);
  if (!query) {
    return { data: null, error: "Invalid query parameters" };
  }

  const url = `${OPENWEATHER_API_BASE}/weather?${query}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  return makeOpenWeatherRequest<OpenWeatherCurrent>(url);
}

/**
 * Get forecast from OpenWeatherMap
 */
export async function getForecast(
  params: OpenWeatherLocationParams
): Promise<OpenWeatherApiResult<OpenWeatherForecast>> {
  if (!OPENWEATHER_API_KEY) {
    return { data: null, error: "API key not configured" };
  }

  const query = buildQuery(params);
  if (!query) {
    return { data: null, error: "Invalid query parameters" };
  }

  const url = `${OPENWEATHER_API_BASE}/forecast?${query}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  return makeOpenWeatherRequest<OpenWeatherForecast>(url);
}
