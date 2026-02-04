import { z } from "zod";

export const OpenWeatherCoordSchema = z.object({
  lat: z.number().min(-90).max(90).describe("Latitude of the location"),
  lon: z.number().min(-180).max(180).describe("Longitude of the location"),
});
export type OpenWeatherCoord = z.infer<typeof OpenWeatherCoordSchema>;

export const OpenWeatherLocationParamsSchema = z.object({
  city: z
    .string()
    .optional()
    .describe("City name (e.g., 'Hong Kong', 'New York'). Optional if coordinates are provided."),
  coord: OpenWeatherCoordSchema.optional().describe("Coordinates (optional if city is provided)."),
});
export type OpenWeatherLocationParams = z.infer<typeof OpenWeatherLocationParamsSchema>;

export interface OpenWeatherMain {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
}

export interface OpenWeatherWeather {
  main: string;
  description: string;
  icon: string;
}

export interface OpenWeatherWind {
  speed: number;
  deg: number;
}

export interface OpenWeatherSys {
  country?: string;
}

export interface OpenWeatherCurrent {
  name?: string;
  coord?: OpenWeatherCoord;
  main?: OpenWeatherMain;
  weather?: OpenWeatherWeather[];
  wind?: OpenWeatherWind;
  sys?: OpenWeatherSys;
}

export interface OpenWeatherForecastItem {
  dt: number;
  main: OpenWeatherMain;
  weather: OpenWeatherWeather[];
  wind: OpenWeatherWind;
  dt_txt?: string;
}

export interface OpenWeatherCity {
  name: string;
  country: string;
  coord: OpenWeatherCoord;
}

export interface OpenWeatherForecast {
  city?: OpenWeatherCity;
  list: OpenWeatherForecastItem[];
}
