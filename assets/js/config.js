// Weather API Configuration
// API key is now stored securely on the server-side (api/config.php)
// Client-side code uses backend proxy endpoints

const WEATHER_CONFIG = {
    // Backend API endpoints (secure proxy)
    // API key is handled server-side in api/weather.php
    API_BASE_URL: 'api', // Relative path to backend API
    CURRENT_WEATHER_URL: 'api/weather.php',
    FORECAST_URL: 'api/weather.php',
    
    // Default location (Santo Niño, San Pablo City, Laguna, Philippines)
    DEFAULT_CITY: 'Santo Niño, San Pablo City',
    DEFAULT_COUNTRY: 'PH',
    
    // Update intervals (in milliseconds)
    UPDATE_INTERVAL: 300000, // 5 minutes for current weather
    FORECAST_UPDATE_INTERVAL: 600000, // 10 minutes for forecast
    
    // Units: 'metric' for Celsius, 'imperial' for Fahrenheit
    UNITS: 'metric',
    
    // Language for weather descriptions
    LANGUAGE: 'en'
};

// Helper function to get location coordinates
// Can be extended to use geolocation API
// NOTE: API calls now use coordinates (lat/lon) which is more reliable than city names
async function getLocationCoordinates() {
    // Santo Niño, San Pablo City, Laguna, Philippines
    // Coordinates: 14.052715243315513, 121.36301029071926
    
    return {
        lat: 14.052715243315513,  // Latitude for Santo Niño, San Pablo City, Laguna
        lon: 121.36301029071926,  // Longitude for Santo Niño, San Pablo City, Laguna
        city: WEATHER_CONFIG.DEFAULT_CITY,      // For display purposes
        country: WEATHER_CONFIG.DEFAULT_COUNTRY // For display purposes
    };
}

// API key is now handled server-side
// This function always returns true since backend handles configuration
function isApiKeyConfigured() {
    return true; // Backend handles API key validation
}

// Export to WEATHER_CONFIG for easier access
WEATHER_CONFIG.isApiKeyConfigured = isApiKeyConfigured;

