# Weather MCP

MCP server for weather (current + forecast) via OpenWeatherMap. Use with Cursor or other MCP clients.

## Setup

```bash
npm install
npm run build
cp .env.example .env
```

Put your key in `.env`: `OPENWEATHER_API_KEY=your-key`. Get one at [openweathermap.org/api](https://openweathermap.org/api).

## Use in Cursor

Add to your MCP config:

```json
{
  "mcpServers": {
    "weather": {
      "command": "node",
      "args": ["/path/to/weather-mcp/build/index.js"],
      "env": { "OPENWEATHER_API_KEY": "your-key" }
    }
  }
}
```

Replace `/path/to/weather-mcp` with this project’s path. Restart Cursor, then ask for weather by city (e.g. “What’s the forecast for Tokyo?”).
