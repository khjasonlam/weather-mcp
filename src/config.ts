import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Get the directory of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from .env file in project root
// The .env file is in the project root, which is one level up from src/
dotenv.config({ path: join(__dirname, "..", ".env") });

// API Configuration
export const OPENWEATHER_API_BASE = "https://api.openweathermap.org/data/2.5";

// Get OpenWeatherMap API key from environment
export const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
