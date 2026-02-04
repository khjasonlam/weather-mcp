import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { OPENWEATHER_API_KEY } from "./config.js";
import { getCurrentWeather, getForecast } from "./api/openweather.js";
import { formatOpenWeatherCurrent, formatOpenWeatherForecast } from "./utils/formatters.js";

// Create server instance
const server = new McpServer({
  name: "weather",
  version: "1.0.0",
});

// Register weather tools
server.registerTool(
  "get-forecast",
  {
    title: "Get Weather Forecast",
    description: "Get weather forecast for a location (supports coordinates or city name)",
    inputSchema: {
      latitude: z
        .number()
        .min(-90)
        .max(90)
        .optional()
        .describe("Latitude of the location (optional if city is provided)"),
      longitude: z
        .number()
        .min(-180)
        .max(180)
        .optional()
        .describe("Longitude of the location (optional if city is provided)"),
      city: z
        .string()
        .optional()
        .describe("City name (e.g., 'Hong Kong', 'New York'). Optional if coordinates are provided."),
    },
  },
  async ({ latitude, longitude, city }) => {
    // Use OpenWeatherMap for international support
    if (OPENWEATHER_API_KEY) {
      const locationName = city || (latitude !== undefined && longitude !== undefined ? `${latitude}, ${longitude}` : null);

      if (!locationName) {
        return {
          content: [
            {
              type: "text",
              text: "Please provide either a city name or both latitude and longitude coordinates.",
            },
          ],
        };
      }

      // Get current weather and forecast
      const currentResult = await getCurrentWeather(city, latitude, longitude);
      const forecastResult = await getForecast(city, latitude, longitude);

      if (currentResult.error || !currentResult.data) {
        const errorMsg = currentResult.error || "Unknown error";
        return {
          content: [
            {
              type: "text",
              text: `Failed to retrieve weather data for ${locationName}: ${errorMsg}. Please check if the location name is correct or if the API key is valid.`,
            },
          ],
        };
      }

      // Format the response
      let result = formatOpenWeatherCurrent(currentResult.data);
      
      if (forecastResult.data) {
        result += formatOpenWeatherForecast(forecastResult.data);
      }

      return {
        content: [
          {
            type: "text",
            text: result,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: "OpenWeatherMap API key not configured. Please set OPENWEATHER_API_KEY environment variable.",
        },
      ],
    };
  },
);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Weather MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
