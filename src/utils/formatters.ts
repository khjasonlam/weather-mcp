import type { OpenWeatherForecastItem } from "../types.js";
import { getWindDirection } from "./wind.js";

/**
 * Format OpenWeatherMap current weather for display
 */
export function formatOpenWeatherCurrent(
  currentData: {
    name?: string;
    sys?: { country?: string };
    weather?: Array<{ description: string }>;
    main?: { temp: number; feels_like: number; humidity: number; pressure: number };
    wind?: { speed: number; deg: number };
  }
): string {
  const cityName = currentData.name || "Unknown";
  const country = currentData.sys?.country || "";
  const currentWeather = currentData.weather?.[0];
  const currentMain = currentData.main;
  const currentWind = currentData.wind;

  let result = `Current Weather for ${cityName}${country ? `, ${country}` : ""}:\n\n`;

  if (currentWeather && currentMain) {
    result += `Condition: ${currentWeather.description}\n`;
    result += `Temperature: ${Math.round(currentMain.temp)}°C (feels like ${Math.round(currentMain.feels_like)}°C)\n`;
    result += `Humidity: ${currentMain.humidity}%\n`;
    result += `Pressure: ${currentMain.pressure} hPa\n`;
    if (currentWind) {
      const windDir = getWindDirection(currentWind.deg);
      result += `Wind: ${(currentWind.speed * 3.6).toFixed(1)} km/h ${windDir}\n`;
    }
  }

  return result;
}

/**
 * Format OpenWeatherMap forecast for display
 */
export function formatOpenWeatherForecast(forecastData: {
  list: OpenWeatherForecastItem[];
}): string {
  if (!forecastData.list || forecastData.list.length === 0) {
    return "";
  }

  let result = `\n5-Day Forecast:\n\n`;

  // Group by day and show daily summary
  const dailyForecasts = new Map<string, OpenWeatherForecastItem[]>();

  forecastData.list.forEach((item) => {
    if (item.dt_txt) {
      const date = new Date(item.dt_txt);
      const dateKey = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      });

      if (!dailyForecasts.has(dateKey)) {
        dailyForecasts.set(dateKey, []);
      }
      dailyForecasts.get(dateKey)!.push(item);
    }
  });

  dailyForecasts.forEach((items, dateKey) => {
    const temps = items.map((item) => item.main.temp);
    const minTemp = Math.round(Math.min(...temps));
    const maxTemp = Math.round(Math.max(...temps));
    const mainWeather = items[Math.floor(items.length / 2)].weather[0];

    result += `${dateKey}:\n`;
    result += `  ${mainWeather.description}\n`;
    result += `  High: ${maxTemp}°C, Low: ${minTemp}°C\n`;
    result += `---\n`;
  });

  return result;
}
