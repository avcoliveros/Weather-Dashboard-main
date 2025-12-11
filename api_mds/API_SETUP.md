# Weather API Setup Guide

This guide will help you set up the OpenWeatherMap API for your weather dashboard.

## Step 1: Get Your Free API Key

1. **Visit OpenWeatherMap**
   - Go to [https://openweathermap.org/api](https://openweathermap.org/api)

2. **Sign Up for Free Account**
   - Click "Sign Up" or go to [https://home.openweathermap.org/users/sign_up](https://home.openweathermap.org/users/sign_up)
   - Fill in your email, username, and password
   - Check your email to verify your account

3. **Get Your API Key**
   - Log in to your account at [https://home.openweathermap.org](https://home.openweathermap.org)
   - Navigate to "API Keys" section (usually in your account dashboard)
   - You'll see a default API key, or you can create a new one
   - Copy your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

## Step 2: Configure Your Dashboard

1. **Open the Config File**
   - Navigate to: `assets/js/config.js`

2. **Add Your API Key**
   - Find the line: `API_KEY: 'YOUR_API_KEY_HERE',`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key
   - Example: `API_KEY: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',`

3. **Customize Location (Optional)**
   - By default, the dashboard shows weather for **Santo Niño, San Pablo City, Laguna, Philippines**
   - The dashboard uses **coordinates** (more reliable than city names)
   - To change location, edit these lines in `config.js`:
     ```javascript
     // Coordinates (recommended - more accurate)
     lat: 14.052715243315513,
     lon: 121.36301029071926,
     // Display name
     DEFAULT_CITY: 'Santo Niño, San Pablo City',
     DEFAULT_COUNTRY: 'PH',
     ```
   - Example for New York:
     ```javascript
     lat: 40.7128,
     lon: -74.0060,
     DEFAULT_CITY: 'New York',
     DEFAULT_COUNTRY: 'US',
     ```
   - **Tip:** Find coordinates at https://www.latlong.net/

## Step 3: Test Your Setup

1. **Open Your Dashboard**
   - Start your local server (XAMPP, WAMP, etc.)
   - Navigate to: `http://localhost/Weather-Dashboard-main/index.php`

2. **Check Browser Console**
   - Press F12 to open Developer Tools
   - Go to the "Console" tab
   - If you see errors about API key, double-check your configuration

3. **Verify Data**
   - The dashboard should now show real weather data
   - Temperature, wind speed, humidity, etc. should update automatically

## Troubleshooting

### "API key not configured" Error
- Make sure you've replaced `'YOUR_API_KEY_HERE'` in `config.js`
- Check that the API key is wrapped in quotes: `'your-key-here'`
- Clear your browser cache and refresh the page

### "Invalid API key" Error
- Verify your API key is correct
- Check that you've activated your API key in OpenWeatherMap dashboard
- Free tier API keys may take a few minutes to activate after creation

### "City not found" Error
- Verify the city name and country code are correct
- Use standard city names (e.g., "New York" not "NYC")
- Country codes should be 2-letter ISO codes (e.g., "US", "PH", "GB")

### No Data Loading
- Check your internet connection
- Open browser console (F12) to see error messages
- Verify your API key is active and not exceeded rate limits

## API Rate Limits (Free Tier)

- **60 calls/minute**
- **1,000,000 calls/month**

This is more than enough for a dashboard that updates every 5 minutes (288 updates/day = ~8,640/month).

## Security Note

⚠️ **Important:** Never commit your API key to public repositories!

- Keep `config.js` out of version control if sharing code
- Consider using environment variables for production
- For production, set up a backend proxy to hide your API key

## Alternative: Using Environment Variables

For production environments, you can modify `config.js` to read from environment variables:

```javascript
API_KEY: process.env.OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE',
```

## Support

- OpenWeatherMap Documentation: [https://openweathermap.org/api](https://openweathermap.org/api)
- OpenWeatherMap Support: [https://openweathermap.org/appid](https://openweathermap.org/appid)

## Next Steps

Once your API is configured, your dashboard will:
- ✅ Display real-time weather data
- ✅ Show hourly forecasts
- ✅ Update automatically every 5 minutes
- ✅ Display accurate wind information
- ✅ Show sunrise/sunset times