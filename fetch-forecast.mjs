// Load config first (sets up dotenv from project root)
import "./build/config.js";
import { getCurrentWeather, getForecast } from "./build/api/openweather.js";
import {
  formatOpenWeatherCurrent,
  formatOpenWeatherForecast,
} from "./build/utils/formatters.js";

const city = "Osaka";
const currentResult = await getCurrentWeather(city);
const forecastResult = await getForecast(city);

if (currentResult.error || !currentResult.data) {
  console.error("Error:", currentResult.error || "No data");
  process.exit(1);
}

let output = formatOpenWeatherCurrent(currentResult.data);
if (forecastResult.data) {
  output += formatOpenWeatherForecast(forecastResult.data);
}
console.log(output);
