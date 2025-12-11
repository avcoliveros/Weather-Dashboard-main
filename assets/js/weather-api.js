// Weather API Service
// Handles all API calls to OpenWeatherMap and data processing

class WeatherAPI {
    constructor(config) {
        this.config = config;
        this.currentWeather = null;
        this.forecast = null;
        this.lastUpdate = null;
    }

    /**
     * Build backend API URL with parameters
     * Now uses secure backend proxy instead of direct OpenWeatherMap calls
     */
    buildUrl(endpoint, params = {}) {
        // Use relative URL for backend proxy
        // Get the base path from current page location to handle subdirectories correctly
        // This ensures the API path is relative to the project root, not the server root
        const currentPath = window.location.pathname;
        const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
        const url = new URL(endpoint, window.location.origin + basePath);
        
        // Add all parameters to URL
        Object.keys(params).forEach(key => {
            if (params[key] !== null && params[key] !== undefined) {
                url.searchParams.append(key, params[key]);
            }
        });
        
        return url.toString();
    }

    /**
     * Fetch current weather data
     * Can use either city/country OR coordinates (lat/lon)
     * @param {string} city - City name (optional if using coordinates)
     * @param {string} country - Country code (optional if using coordinates)
     * @param {number} lat - Latitude (optional, alternative to city)
     * @param {number} lon - Longitude (optional, alternative to city)
     */
    async fetchCurrentWeather(city, country, lat = null, lon = null) {
        try {
            // Build backend API URL with type parameter
            const params = { type: 'current' };
            
            // Use coordinates if provided (more reliable)
            if (lat !== null && lon !== null) {
                params.lat = lat;
                params.lon = lon;
            } else {
                // Fall back to city name
                params.city = city;
                params.country = country;
            }
            
            const url = this.buildUrl(this.config.CURRENT_WEATHER_URL, params);
            const response = await fetch(url);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMsg = errorData.message || response.statusText;
                
                if (response.status === 401 || response.status === 500) {
                    throw new Error(`API configuration error (${response.status}). ${errorMsg}. Please check server-side API configuration in api/config.php`);
                } else if (response.status === 404) {
                    const locationInfo = (lat !== null && lon !== null) 
                        ? `coordinates (${lat}, ${lon})`
                        : `"${city}, ${country}"`;
                    throw new Error(`Location not found (404): ${locationInfo}. ${errorMsg}. Try using coordinates or a major city name.`);
                } else {
                    throw new Error(`API error (${response.status}): ${errorMsg}`);
                }
            }
            
            const data = await response.json();
            
            // Check for backend error response
            if (data.error) {
                throw new Error(data.message || 'Backend API error');
            }
            
            this.currentWeather = data;
            this.lastUpdate = new Date();
            return data;
        } catch (error) {
            console.error('Error fetching current weather:', error);
            throw error;
        }
    }

    /**
     * Fetch hourly forecast (5-day / 3-hour forecast)
     * Can use either city/country OR coordinates (lat/lon)
     * @param {string} city - City name (optional if using coordinates)
     * @param {string} country - Country code (optional if using coordinates)
     * @param {number} lat - Latitude (optional, alternative to city)
     * @param {number} lon - Longitude (optional, alternative to city)
     */
    async fetchForecast(city, country, lat = null, lon = null) {
        try {
            // Build backend API URL with type parameter
            const params = { type: 'forecast' };
            
            // Use coordinates if provided (more reliable)
            if (lat !== null && lon !== null) {
                params.lat = lat;
                params.lon = lon;
            } else {
                // Fall back to city name
                params.city = city;
                params.country = country;
            }
            
            const url = this.buildUrl(this.config.FORECAST_URL, params);
            const response = await fetch(url);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMsg = errorData.message || response.statusText;
                
                if (response.status === 401 || response.status === 500) {
                    throw new Error(`API configuration error (${response.status}). ${errorMsg}. Please check server-side API configuration in api/config.php`);
                } else {
                    throw new Error(`Forecast API error (${response.status}): ${errorMsg}`);
                }
            }
            
            const data = await response.json();
            
            // Check for backend error response
            if (data.error) {
                const errorMsg = data.message || 'Backend API error';
                const errorCode = data.code ? ` (Code: ${data.code})` : '';
                throw new Error(`${errorMsg}${errorCode}`);
            }
            
            // Validate forecast data structure
            if (!data || !data.list || !Array.isArray(data.list)) {
                console.warn('Invalid forecast data structure:', data);
                throw new Error('Invalid forecast data received from API');
            }
            
            this.forecast = data;
            return data;
        } catch (error) {
            console.error('Error fetching forecast:', error);
            // If it's already an Error object with a message, re-throw it
            if (error instanceof Error) {
                throw error;
            }
            // Otherwise, wrap it in an Error
            throw new Error(`Forecast API error: ${error.message || error}`);
        }
    }

    /**
     * Get weather icon based on OpenWeatherMap condition codes and weather IDs
     */
    getWeatherIcon(weatherCode, iconCode) {
        // First, check for specific weather conditions by ID for more granular control
        // Weather IDs: https://openweathermap.org/weather-conditions
        if (weatherCode) {
            // Snow conditions (600-622)
            if (weatherCode >= 600 && weatherCode <= 622) {
                // Heavy snow (622) or snow storm
                if (weatherCode === 622 || weatherCode === 602) {
                    return 'resources/icon/grid_2/snow-storm.gif';
                }
                // Regular snow
                return 'resources/icon/grid_2/snow.gif';
            }
            
            // Drizzle conditions (300-321)
            if (weatherCode >= 300 && weatherCode <= 321) {
                return 'resources/icon/grid_2/drizzle.gif';
            }
            
            // Heavy rain (502, 503, 504)
            if (weatherCode >= 502 && weatherCode <= 504) {
                return 'resources/icon/grid_2/rain.gif';
            }
        }
        
        // Map OpenWeatherMap icon codes to local icons
        const iconMap = {
            '01d': 'sun.gif',                    // clear sky day
            '01n': 'sun.gif',                    // clear sky night
            '02d': 'cloudy.gif',                 // few clouds day
            '02n': 'night-cloudy.gif',           // few clouds night
            '03d': 'scattered-clouds.gif',       // scattered clouds day
            '03n': 'night-cloudy.gif',           // scattered clouds night
            '04d': 'cloudy.gif',                 // broken clouds day
            '04n': 'night-cloudy.gif',           // broken clouds night
            '09d': 'drizzle.gif',                // shower rain day
            '09n': 'drizzle.gif',                // shower rain night
            '10d': 'rain.gif',                   // rain day
            '10n': 'rain.gif',                   // rain night
            '11d': 'storm.gif',                  // thunderstorm day
            '11n': 'storm.gif',                  // thunderstorm night
            '13d': 'snow.gif',                   // snow day
            '13n': 'snow.gif',                   // snow night
            '50d': 'mist.png',                   // mist day
            '50n': 'mist.png'                    // mist night
        };

        const icon = iconMap[iconCode] || 'cloudy.gif';
        return `resources/icon/grid_2/${icon}`;
    }

    /**
     * Convert wind direction in degrees to compass direction
     */
    degreesToCompass(degrees) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 
                          'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round(degrees / 22.5) % 16;
        return directions[index];
    }

    /**
     * Convert wind direction in degrees to full-word compass direction
     * (e.g., "N", "NNE" → "North", "North-NorthEast")
     * This is used specifically by Grid 4 where a more descriptive label is desired.
     */
    degreesToCompassFull(degrees) {
        const directionsFull = [
            'North',
            'North-NorthEast',
            'NorthEast',
            'East-NorthEast',
            'East',
            'East-SouthEast',
            'SouthEast',
            'South-SouthEast',
            'South',
            'South-SouthWest',
            'SouthWest',
            'West-SouthWest',
            'West',
            'West-NorthWest',
            'NorthWest',
            'North-NorthWest'
        ];
        const index = Math.round(degrees / 22.5) % 16;
        return directionsFull[index];
    }

    /**
     * Format time for sunrise/sunset
     */
    formatTime(timestamp) {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }

    /**
     * Convert m/s to km/h
     */
    msToKmh(ms) {
        return Math.round(ms * 3.6);
    }

    /**
     * Calculate heat index (simplified formula)
     */
    calculateHeatIndex(temp, humidity) {
        // Simplified heat index calculation
        if (temp < 27) return temp;
        
        const hi = 0.5 * (temp + 61.0 + ((temp - 68.0) * 1.2) + (humidity * 0.094));
        return Math.round(hi);
    }

    /**
     * Calculate UV Index based on location, time, and weather conditions
     * This is an estimation since free tier doesn't include UV data
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude  
     * @param {Date} date - Current date/time
     * @param {number} cloudCover - Cloud cover percentage (0-100)
     * @returns {number} Estimated UV Index (0-11+)
     */
    calculateUVIndex(lat, lon, date = new Date(), cloudCover = 0) {
        // Base UV calculation based on:
        // 1. Time of day (peak at solar noon)
        // 2. Latitude (higher near equator)
        // 3. Season (based on day of year)
        // 4. Cloud cover reduction
        
        const now = date || new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const dayOfYear = this.getDayOfYear(now);
        
        // Solar noon approximation (simplified - doesn't account for longitude)
        const solarNoon = 12; // Simplified to 12:00
        
        // Calculate time from solar noon (in hours)
        const timeFromNoon = Math.abs(hours + minutes / 60 - solarNoon);
        
        // Maximum UV based on latitude and season
        // Near equator (0°): ~12-14 UV
        // Philippines (~14°N): ~10-12 UV peak
        const latitudeFactor = Math.max(0, 1 - Math.abs(lat) / 90);
        const maxUVEquator = 12 + 2 * Math.cos((dayOfYear - 172) * 2 * Math.PI / 365);
        const maxUV = maxUVEquator * latitudeFactor;
        
        // Time of day factor (UV peaks at solar noon)
        // Use a simplified curve that peaks at noon
        let timeFactor = 0;
        if (timeFromNoon <= 6) {
            // UV is significant from 6am to 6pm (6 hours before/after noon)
            timeFactor = Math.cos((timeFromNoon / 6) * Math.PI / 2);
        }
        
        // Cloud cover reduction (clouds block UV)
        // Heavy clouds (100%) reduce UV by ~80%
        const cloudReduction = 1 - (cloudCover / 100) * 0.8;
        
        // Calculate UV Index
        let uvIndex = maxUV * timeFactor * cloudReduction;
        
        // Ensure reasonable bounds (0-15)
        uvIndex = Math.max(0, Math.min(15, uvIndex));
        
        return Math.round(uvIndex * 10) / 10; // Round to 1 decimal
    }

    /**
     * Get day of year (1-365)
     */
    getDayOfYear(date) {
        const start = new Date(date.getFullYear(), 0, 0);
        const diff = date - start;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }

    /**
     * Get hourly forecast data from 5am to midnight (00:00) in military time
     * Creates hourly data from forecast API's 3-hour intervals
     */
    getHourlyForecast(forecastData, hours = 24) {
        if (!forecastData || !forecastData.list) {
            return [];
        }

        const hourly = [];
        
        // Generate hours from 5am (05:00) to midnight (00:00) = 20 hours
        const startHour = 5; // Start at 5am
        const hoursList = []; // Will contain: 5, 6, 7, ..., 23, 0
        
        // Create list of hours from 5am to midnight
        for (let i = 0; i < 20; i++) {
            const hour = (startHour + i) % 24;
            hoursList.push(hour);
        }

        // Create a map of forecast data by hour (using nearest 3-hour forecast)
        const forecastMap = new Map();
        forecastData.list.forEach(item => {
            const forecastTime = new Date(item.dt * 1000);
            const forecastHour = forecastTime.getHours();
            forecastMap.set(forecastHour, item);
        });

        // Generate hourly data for each hour from 5am to midnight
        hoursList.forEach((targetHour, index) => {
            // Find the closest forecast data (3-hour intervals)
            let closestForecast = null;
            let minDiff = Infinity;

            forecastData.list.forEach(item => {
                const forecastTime = new Date(item.dt * 1000);
                const forecastHour = forecastTime.getHours();
                const hourDiff = Math.abs((forecastHour - targetHour + 12) % 24 - 12);
                
                if (hourDiff < minDiff) {
                    minDiff = hourDiff;
                    closestForecast = item;
                }
            });

            // Use the closest forecast or the first one if none found
            const item = closestForecast || forecastData.list[Math.floor(index / 3)] || forecastData.list[0];
            
            if (item) {
                const forecastTime = new Date(item.dt * 1000);
                
                hourly.push({
                    hour: targetHour,
                    time: targetHour,
                    timeString: `${targetHour.toString().padStart(2, '0')}:00`, // Military time format
                    temp: Math.round(item.main.temp),
                    icon: item.weather[0].icon,
                    iconUrl: this.getWeatherIcon(item.weather[0].id, item.weather[0].icon),
                    description: item.weather[0].description,
                    windSpeed: this.msToKmh(item.wind.speed),
                    windDir: item.wind.deg ? this.degreesToCompass(item.wind.deg) : 'N/A',
                    humidity: item.main.humidity,
                    timestamp: item.dt
                });
            }
        });

        return hourly;
    }
}

// Create global instance
const weatherAPI = new WeatherAPI(WEATHER_CONFIG);

