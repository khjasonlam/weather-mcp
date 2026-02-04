// OpenWeatherMap API Types
export interface OpenWeatherCoord {
  lat: number;
  lon: number;
}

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
