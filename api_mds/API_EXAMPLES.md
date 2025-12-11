# API Call Examples - Weather Dashboard

## 📡 How API Calls Work in This Dashboard

### Current Setup (Using Coordinates)

The dashboard now uses **coordinates (lat/lon)** instead of just city names, which is more reliable!

**Example API Call:**
```javascript
// URL that gets generated:
https://api.openweathermap.org/data/2.5/weather?lat=14.5995&lon=120.9842&appid=YOUR_KEY&units=metric&lang=en
```

## 🔧 How to Customize Your Location

### Method 1: Change Coordinates in `config.js`

Edit `assets/js/config.js`:

```javascript
async function getLocationCoordinates() {
    return {
        lat: 14.5995,   // ← Change this
        lon: 120.9842,  // ← Change this
        city: 'Manila',
        country: 'PH'
    };
}
```

### Method 2: Find Coordinates Online

1. Go to: https://www.latlong.net/
2. Search for your city (e.g., "Santo Niño, Philippines")
3. Copy the latitude and longitude
4. Paste them in `config.js`

### Example: Santo Niño Coordinates

To use "Santo Niño" instead of Manila, find its coordinates:

```javascript
// Example (you need to find actual coordinates):
lat: 14.1234,  // Replace with actual latitude
lon: 121.5678, // Replace with actual longitude
city: 'Santo Niño',
country: 'PH'
```

## 📋 API Endpoint Examples

### 1. Current Weather by City Name
```javascript
// URL:
https://api.openweathermap.org/data/2.5/weather?q=Manila,PH&appid=YOUR_KEY&units=metric

// JavaScript:
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Manila,PH&appid=${API_KEY}&units=metric`
);
const data = await response.json();
```

### 2. Current Weather by Coordinates ✅ (What We Use Now)
```javascript
// URL:
https://api.openweathermap.org/data/2.5/weather?lat=14.5995&lon=120.9842&appid=YOUR_KEY&units=metric

// JavaScript:
const lat = 14.5995;
const lon = 120.9842;
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
);
const data = await response.json();
```

### 3. 5-Day Forecast by Coordinates ✅ (What We Use Now)
```javascript
// URL:
https://api.openweathermap.org/data/2.5/forecast?lat=14.5995&lon=120.9842&appid=YOUR_KEY&units=metric

// JavaScript:
const lat = 14.5995;
const lon = 120.9842;
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
);
const data = await response.json();
```

## 🆚 API Version Comparison

### Free Tier (What We Use) ✅

**API 2.5 - Current Weather:**
```
GET https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
```

**API 2.5 - Forecast:**
```
GET https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}
```

**Benefits:**
- ✅ Free
- ✅ Works with coordinates
- ✅ Sufficient for dashboard needs

### Paid Tier (One Call API 3.0)

**The endpoint you mentioned:**
```
GET https://api.openweathermap.org/data/3.0/onecall/timemachine?lat={lat}&lon={lon}&dt={time}&appid={API key}
```

**Note:**
- ⚠️ Requires paid subscription ($40/month+)
- ⚠️ For historical weather data only
- ⚠️ Not needed for current weather dashboard

## 🧪 Testing API Calls

### Test in Browser

1. **Test Current Weather:**
   ```
   https://api.openweathermap.org/data/2.5/weather?lat=14.5995&lon=120.9842&appid=YOUR_KEY&units=metric
   ```

2. **Test Forecast:**
   ```
   https://api.openweathermap.org/data/2.5/forecast?lat=14.5995&lon=120.9842&appid=YOUR_KEY&units=metric
   ```

3. **Replace `YOUR_KEY` with your actual API key**

### Test in JavaScript Console

```javascript
// Test API call in browser console (F12)
async function testAPI() {
    const API_KEY = 'your-api-key-here';
    const lat = 14.5995;
    const lon = 120.9842;
    
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log('Success!', data);
    } catch (error) {
        console.error('Error:', error);
    }
}

testAPI();
```

## 🔍 How Our Code Makes API Calls

### Step 1: Build URL
```javascript
// In weather-api.js - buildUrl() function
const url = new URL('https://api.openweathermap.org/data/2.5/weather', BASE_URL);
url.searchParams.append('appid', API_KEY);
url.searchParams.append('units', 'metric');
url.searchParams.append('lat', 14.5995);
url.searchParams.append('lon', 120.9842);
```

### Step 2: Fetch Data
```javascript
// In weather-api.js - fetchCurrentWeather() function
const response = await fetch(url);
const data = await response.json();
```

### Step 3: Handle Response
```javascript
if (!response.ok) {
    // Handle errors (401, 404, etc.)
    throw new Error('API error');
}
// Use the data
return data;
```

## 📍 Popular Location Coordinates

Here are coordinates for common locations you might want to use:

```javascript
// Manila, Philippines
lat: 14.5995, lon: 120.9842

// Quezon City, Philippines  
lat: 14.6760, lon: 121.0437

// Cebu City, Philippines
lat: 10.3157, lon: 123.8854

// New York, USA
lat: 40.7128, lon: -74.0060

// Los Angeles, USA
lat: 34.0522, lon: -118.2437

// London, UK
lat: 51.5074, lon: -0.1278
```

To find coordinates for "Santo Niño" or any other location:
- Visit: https://www.latlong.net/
- Search for the location
- Copy latitude and longitude

## ✅ What Changed

1. ✅ API calls now use **coordinates** (more reliable)
2. ✅ Still supports city names as fallback
3. ✅ Better error messages
4. ✅ Works with any location coordinates

## 🚀 Next Steps

1. Find coordinates for your desired location
2. Update `config.js` with new lat/lon
3. Refresh browser - weather will update automatically!

---