# Understanding API Calls in the Weather Dashboard

## 🔍 How Our Current API Calls Work

### Current Implementation (Free Tier - API 2.5)

We're currently using **two API endpoints**:

#### 1. **Current Weather API Call**
```javascript
// URL Format:
https://api.openweathermap.org/data/2.5/weather?q=Manila,PH&appid=YOUR_KEY&units=metric&lang=en

// What we call:
weatherAPI.fetchCurrentWeather('Manila', 'PH')
```

#### 2. **5-Day Forecast API Call**
```javascript
// URL Format:
https://api.openweathermap.org/data/2.5/forecast?q=Manila,PH&appid=YOUR_KEY&units=metric&lang=en

// What we call:
weatherAPI.fetchForecast('Manila', 'PH')
```

### How It's Built

The `buildUrl()` function in `weather-api.js` constructs the full URL:

```javascript
buildUrl(endpoint, params = {}) {
    const url = new URL(endpoint, this.config.BASE_URL);
    url.searchParams.append('appid', this.config.API_KEY);  // Your API key
    url.searchParams.append('units', this.config.UNITS);     // metric/imperial
    url.searchParams.append('lang', this.config.LANGUAGE);   // Language
    
    // Add any additional parameters
    Object.keys(params).forEach(key => {
        url.searchParams.append(key, params[key]);
    });
    
    return url.toString();
}
```

## 📊 API Endpoint Comparison

### Free Tier (What We're Using) ✅

**Current Weather:**
```
GET https://api.openweathermap.org/data/2.5/weather?q={city},{country}&appid={API key}
```

**5-Day Forecast:**
```
GET https://api.openweathermap.org/data/2.5/forecast?q={city},{country}&appid={API key}
```

**Benefits:**
- ✅ Free
- ✅ Works with city names
- ✅ Works with coordinates (lat/lon)
- ✅ Sufficient for most dashboards

### One Call API 3.0 (The One You Shared) ⚠️

**Timemachine (Historical Data):**
```
GET https://api.openweathermap.org/data/3.0/onecall/timemachine?lat={lat}&lon={lon}&dt={time}&appid={API key}
```

**Important Notes:**
- ⚠️ **Requires paid subscription** ($40/month+)
- ⚠️ **For historical data only** (past weather)
- ⚠️ Free tier doesn't have access to version 3.0
- ✅ Better if you need historical weather data

## 🔧 Better Approach: Use Coordinates Instead of City Names

Since you're having issues with "Santo Niño", let's use **coordinates (lat/lon)** instead! This is more reliable.

### Option 1: Use Coordinates for Current Weather

We can modify our API calls to use coordinates:

```javascript
// Instead of: q=Manila,PH
// Use: lat=14.5995&lon=120.9842
```

Let me update the code to support coordinates!

### Option 2: Use Current Location

We can also use the browser's geolocation API to get user's location automatically.

## 🚀 Let's Improve Your API Calls

I can help you:

1. **Use coordinates instead of city names** (more reliable)
2. **Add support for geolocation** (automatic location)
3. **Better error handling** (try coordinates if city fails)
4. **Add the One Call API** (if you have paid subscription)

Which would you like me to implement?

---

## 📝 Quick Reference: Making API Calls

### Basic Fetch Call
```javascript
async function fetchWeather() {
    const url = 'https://api.openweathermap.org/data/2.5/weather?q=Manila,PH&appid=YOUR_KEY&units=metric';
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error:', error);
    }
}
```

### Using Coordinates
```javascript
const lat = 14.5995;
const lon = 120.9842;
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_KEY&units=metric`;
```

### Using City Name
```javascript
const city = 'Manila';
const country = 'PH';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=YOUR_KEY&units=metric`;
```

---