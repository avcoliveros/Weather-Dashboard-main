# Location Configuration - Santo Niño, San Pablo City

Your dashboard is now monitoring weather at:

**Location:** Santo Niño, San Pablo City, Laguna, Philippines  
**Coordinates:** 
- Latitude: `14.052715243315513`
- Longitude: `121.36301029071926`

## 📊 What's Being Monitored

The dashboard will display real-time data for:

- ✅ **Current Temperature** - Real-time temperature in Celsius
- ✅ **Weather Conditions** - Current weather status (sunny, cloudy, rainy, etc.)
- ✅ **Wind Speed & Direction** - Live wind data with visual arrow
- ✅ **Wind Graph** - Historical wind speed visualization
- ✅ **Humidity** - Current humidity percentage
- ✅ **Atmospheric Pressure** - Air pressure readings
- ✅ **Heat Index** - Calculated heat index
- ✅ **Sunrise/Sunset Times** - Daily sunrise and sunset
- ✅ **24-Hour Forecast** - Hourly weather forecast carousel
- ✅ **UV Index** - UV radiation levels

## 🔄 Update Frequency

- **Current Weather:** Updates every 5 minutes
- **Forecast:** Updates every 10 minutes
- **Clock:** Updates every second

## 📍 Configuration Details

**Config File:** `assets/js/config.js`

```javascript
// Coordinates being used:
lat: 14.052715243315513
lon: 121.36301029071926

// Display name:
city: 'Santo Niño, San Pablo City'
country: 'PH'
```

## 🌐 API Calls Being Made

The dashboard makes API calls using these coordinates:

1. **Current Weather:**
   ```
   https://api.openweathermap.org/data/2.5/weather?lat=14.052715243315513&lon=121.36301029071926&appid=YOUR_KEY&units=metric
   ```

2. **5-Day Forecast:**
   ```
   https://api.openweathermap.org/data/2.5/forecast?lat=14.052715243315513&lon=121.36301029071926&appid=YOUR_KEY&units=metric
   ```

## 🚀 Next Steps

1. **Refresh your browser** to load the new location
2. **Wait for data** - First load may take a few seconds
3. **Check all dashboard cards** - They should now show Santo Niño weather data

## 🔍 Verify It's Working

1. Open your dashboard: `http://localhost/Weather-Dashboard-main/index.php`
2. Check the location display - Should show "Santo Niño, San Pablo City, Laguna"
3. Check the side panel - Should show the location name
4. Verify wind data - Should show real wind conditions for this location

## 📝 Notes

- The dashboard uses **coordinates** (not city name) for maximum accuracy
- Coordinates work even if city name is not recognized by OpenWeatherMap
- All weather data is location-specific and real-time

---

**Status:** ✅ Location configured and ready to monitor!  
**Last Updated:** Configuration complete

