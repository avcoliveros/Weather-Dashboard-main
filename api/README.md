# Weather API Backend

This directory contains the secure backend proxy for OpenWeatherMap API calls.

## Security

⚠️ **IMPORTANT**: The API key is stored server-side only and never exposed to clients.

## Setup

1. **Configure API Key**
   - Open `api/config.php`
   - Replace `'YOUR_API_KEY_HERE'` with your OpenWeatherMap API key
   - Get your free API key from: https://openweathermap.org/api

2. **Security Best Practices**
   - Add `api/config.php` to `.gitignore` (already done)
   - Never commit API keys to version control
   - For production, use environment variables instead of hardcoded keys

3. **Test the API**
   ```bash
   # Test current weather
   curl "http://localhost/Weather-Dashboard-main/api/weather.php?type=current&lat=14.0527&lon=121.3630"
   
   # Test forecast
   curl "http://localhost/Weather-Dashboard-main/api/weather.php?type=forecast&lat=14.0527&lon=121.3630"
   ```

## API Endpoints

### Current Weather
```
GET /api/weather.php?type=current&lat={latitude}&lon={longitude}
GET /api/weather.php?type=current&city={city}&country={country}
```

### Forecast
```
GET /api/weather.php?type=forecast&lat={latitude}&lon={longitude}
GET /api/weather.php?type=forecast&city={city}&country={country}
```

## Response Format

Success (200):
```json
{
  "coord": {...},
  "weather": [...],
  "main": {...},
  ...
}
```

Error (400/500):
```json
{
  "error": true,
  "message": "Error description",
  "code": "error_code"
}
```

## Files

- `config.php` - Server-side configuration (contains API key)
- `weather.php` - API proxy endpoint
- `.htaccess` - Security settings
- `README.md` - This file

