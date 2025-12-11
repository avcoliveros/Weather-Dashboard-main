// Main Weather Update Controller
// Coordinates fetching weather data and updating the dashboard

let weatherUpdateInterval = null;

/**
 * Update main weather display (Grid Card 1)
 */
function updateMainWeather(weatherData) {
    if (!weatherData) return;

    try {
        // Update main temperature
        const tempEl = document.getElementById('main-temp');
        if (tempEl) {
            tempEl.textContent = Math.round(weatherData.main.temp);
        }

        // Update weather icon and description
        const iconEl = document.getElementById('main-weather-icon');
        const descEl = document.getElementById('main-weather-desc');
        if (iconEl && weatherData.weather && weatherData.weather[0]) {
            const iconUrl = weatherAPI.getWeatherIcon(
                weatherData.weather[0].id,
                weatherData.weather[0].icon
            );
            iconEl.src = iconUrl;
            iconEl.alt = weatherData.weather[0].description;
        }
        if (descEl && weatherData.weather && weatherData.weather[0]) {
            descEl.textContent = weatherData.weather[0].description
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        }

        // Update sunrise/sunset times
        if (weatherData.sys) {
            const sunriseEl = document.getElementById('sunrise-time');
            const sunsetEl = document.getElementById('sunset-time');
            
            if (sunriseEl && weatherData.sys.sunrise) {
                sunriseEl.textContent = weatherAPI.formatTime(weatherData.sys.sunrise);
            }
            if (sunsetEl && weatherData.sys.sunset) {
                sunsetEl.textContent = weatherAPI.formatTime(weatherData.sys.sunset);
            }
        }

        // Update side panel
        const sideLocation = document.getElementById('side-location');
        const sideArrow = document.getElementById('side-weather-arrow');
        const sideWind = document.getElementById('side-wind');
        const sideWindDirFull = document.getElementById('side-wind-direction-full');
        const sideHumidity = document.getElementById('side-humidity-value');

        // Always show Santo Niño location (not API's city name which might be different)
        if (sideLocation) {
            sideLocation.textContent = 'Santo Niño, S.P.C.';
        }

        // Rotate side arrow based on wind direction (same as Grid 4)
        if (sideArrow && weatherData.wind && weatherData.wind.deg !== undefined) {
            sideArrow.style.transform = `rotate(${weatherData.wind.deg}deg)`;
            sideArrow.style.transition = 'transform 0.5s ease-out';
        }

        // Update wind speed and full direction
        if (sideWind && weatherData.wind) {
            const windSpeed = weatherAPI.msToKmh(weatherData.wind.speed || 0);
            sideWind.textContent = `${windSpeed} km/h`;
        }

        // Update full wind direction (e.g., "East", "NorthEast")
        if (sideWindDirFull && weatherData.wind && weatherData.wind.deg !== undefined) {
            const directionFull = typeof weatherAPI.degreesToCompassFull === 'function'
                ? weatherAPI.degreesToCompassFull(weatherData.wind.deg)
                : weatherAPI.degreesToCompass(weatherData.wind.deg);
            sideWindDirFull.textContent = directionFull;
        } else if (sideWindDirFull) {
            sideWindDirFull.textContent = '---';
        }

        if (sideHumidity && weatherData.main) {
            sideHumidity.textContent = `${weatherData.main.humidity || 0}%`;
        }

        // Update summary metrics (Grid Card 5) - called separately with location info
    } catch (error) {
        console.error('Error updating main weather:', error);
    }
}

/**
 * Update summary metrics (Grid Card 5)
 */
function updateSummaryMetrics(weatherData, location = null) {
    if (!weatherData || !weatherData.main) return;

    try {
        // Humidity
        const humidityEl = document.getElementById('humidity-value');
        if (humidityEl) {
            humidityEl.textContent = `${weatherData.main.humidity || 0}%`;
        }

        // Pressure (convert from hPa to kPa)
        const pressureEl = document.getElementById('pressure-value');
        if (pressureEl && weatherData.main.pressure) {
            const pressureKPa = (weatherData.main.pressure / 10).toFixed(1);
            pressureEl.textContent = `${pressureKPa} kPa`;
        }

        // UV Index - Calculate based on location, time, and cloud cover
        const uvEl = document.getElementById('uv-value');
        if (uvEl && typeof weatherAPI !== 'undefined') {
            // Get location coordinates (prefer passed location, then weather data coords, then default)
            let lat = 14.0527; // Default to Santo Niño lat
            let lon = 121.3630; // Default to Santo Niño lon
            
            if (location && location.lat && location.lon) {
                lat = location.lat;
                lon = location.lon;
            } else if (weatherData.coord) {
                lat = weatherData.coord.lat;
                lon = weatherData.coord.lon;
            }
            
            // Get cloud cover percentage (0-100)
            const cloudCover = weatherData.clouds ? weatherData.clouds.all : 0;
            
            // Calculate UV index
            const uvIndex = weatherAPI.calculateUVIndex(lat, lon, new Date(), cloudCover);
            uvEl.textContent = Math.round(uvIndex); // Display as whole number
        }

        // Heat Index
        const heatIndexEl = document.getElementById('heat-index-value');
        if (heatIndexEl && weatherData.main.temp && weatherData.main.humidity) {
            const heatIndex = weatherAPI.calculateHeatIndex(
                weatherData.main.temp,
                weatherData.main.humidity
            );
            heatIndexEl.textContent = `${heatIndex}°C`;
        }
    } catch (error) {
        console.error('Error updating summary metrics:', error);
    }
}

/**
 * Update wind information (Grid Card 4)
 * Note: This function is kept for backward compatibility but wind updates
 * are now handled by wind-graph.js via updateWindGraph() function
 */
function updateWindData(weatherData) {
    // Wind updates are now handled by wind-graph.js
    // This function is called but wind-graph.js will handle the actual updates
    // when updateWindGraph() is called with both currentWeather and forecastData
    if (!weatherData || !weatherData.wind) return;
    // No-op: wind-graph.js handles all wind display updates
}

/**
 * Show loading state
 */
function showLoadingState(isInitialLoad = false) {
    const loadingScreen = document.getElementById('loading-screen');
    
    if (isInitialLoad && loadingScreen) {
        // Show full loading screen on initial load
        loadingScreen.classList.remove('hidden');
    } else {
        // For subsequent updates, just dim the cards
        const cards = document.querySelectorAll('.grid-card-1, .grid-card-4, .grid-card-5');
        cards.forEach(card => {
            card.style.opacity = '0.6';
            card.style.pointerEvents = 'none';
        });
    }
}

/**
 * Hide loading state
 */
function hideLoadingState() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide full loading screen if it's visible
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after animation completes
        setTimeout(() => {
            if (loadingScreen.classList.contains('hidden')) {
                loadingScreen.style.display = 'none';
            }
        }, 500);
    }
    
    // Restore card opacity
    const cards = document.querySelectorAll('.grid-card-1, .grid-card-4, .grid-card-5');
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.pointerEvents = 'auto';
    });
}

/**
 * Show error message
 */
function showError(message) {
    console.error('Weather API Error:', message);
    
    // Hide loading screen on error
    hideLoadingState();
    
    // Show error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'weather-error';
    errorDiv.style.cssText = 'position:fixed;top:20px;right:20px;background:#f44336;color:white;padding:15px;border-radius:5px;z-index:10000;box-shadow:0 4px 12px rgba(0,0,0,0.3);';
    errorDiv.textContent = `Weather Error: ${message}`;
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

/**
 * Fetch and update all weather data
 */
async function fetchAndUpdateWeather(isInitialLoad = false) {
    // API key is now handled server-side, so we don't need to check it here
    // Backend will return appropriate error if API key is not configured

    showLoadingState(isInitialLoad);

    try {
        const location = await getLocationCoordinates();
        
        // Fetch current weather and forecast in parallel
        // Try coordinates first (more reliable), fall back to city name
        const [currentWeather, forecast] = await Promise.all([
            weatherAPI.fetchCurrentWeather(location.city, location.country, location.lat, location.lon),
            weatherAPI.fetchForecast(location.city, location.country, location.lat, location.lon)
        ]);

        // Update all components
        updateMainWeather(currentWeather);
        updateSummaryMetrics(currentWeather, location); // Pass location for UV calculation
        
        // Update hourly carousel if function exists.
        // Pass both forecast and current weather so the tile that matches
        // the current hour stays in sync with Grid 1 for Santo Niño.
        if (typeof updateHourlyCarousel === 'function') {
            updateHourlyCarousel(forecast, currentWeather);
        }
        
        // Update wind graph and all wind data (handles Grid Card 4)
        // This replaces the old updateWindData() call
        if (typeof updateWindGraph === 'function') {
            updateWindGraph(currentWeather, forecast);
        } else {
            // Fallback: use old function if wind-graph.js not loaded
            updateWindData(currentWeather);
        }

        hideLoadingState();
        
        console.log('Weather data updated successfully');
    } catch (error) {
        hideLoadingState();
        showError(error.message || 'Failed to fetch weather data');
    }
}

/**
 * Initialize weather updates
 */
function initWeatherUpdates() {
    // Initial fetch - pass true to show full loading screen
    fetchAndUpdateWeather(true);
    
    // Set up interval for periodic updates
    if (weatherUpdateInterval) {
        clearInterval(weatherUpdateInterval);
    }
    
    weatherUpdateInterval = setInterval(() => {
        fetchAndUpdateWeather();
    }, WEATHER_CONFIG.UPDATE_INTERVAL);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Show loading screen immediately
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
        loadingScreen.style.display = 'flex';
    }
    
    // Wait a bit for other scripts to load
    setTimeout(() => {
        initWeatherUpdates();
    }, 500);
});

// Clean up interval on page unload
window.addEventListener('beforeunload', () => {
    if (weatherUpdateInterval) {
        clearInterval(weatherUpdateInterval);
    }
});

