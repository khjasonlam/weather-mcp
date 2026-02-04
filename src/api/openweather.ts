import { OPENWEATHER_API_BASE, OPENWEATHER_API_KEY } from "../config.js";
import type { OpenWeatherCurrent, OpenWeatherForecast } from "../types.js";

/**
 * Make a request to the OpenWeatherMap API
 */
async function makeOpenWeatherRequest<T>(url: string): Promise<{ data: T | null; error: string | null }> {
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
function buildQuery(city?: string, latitude?: number, longitude?: number): string | null {
  if (city) {
    return `q=${encodeURIComponent(city)}`;
  } else if (latitude !== undefined && longitude !== undefined) {
    return `lat=${latitude}&lon=${longitude}`;
  }
  return null;
}

/**
 * Get current weather from OpenWeatherMap
 */
export async function getCurrentWeather(
  city?: string,
  latitude?: number,
  longitude?: number
): Promise<{ data: OpenWeatherCurrent | null; error: string | null }> {
  if (!OPENWEATHER_API_KEY) {
    return { data: null, error: "API key not configured" };
  }

  const query = buildQuery(city, latitude, longitude);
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
  city?: string,
  latitude?: number,
  longitude?: number
): Promise<{ data: OpenWeatherForecast | null; error: string | null }> {
  if (!OPENWEATHER_API_KEY) {
    return { data: null, error: "API key not configured" };
  }

  const query = buildQuery(city, latitude, longitude);
  if (!query) {
    return { data: null, error: "Invalid query parameters" };
  }

  const url = `${OPENWEATHER_API_BASE}/forecast?${query}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  return makeOpenWeatherRequest<OpenWeatherForecast>(url);
}
