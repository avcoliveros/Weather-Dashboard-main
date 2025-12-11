document.addEventListener('DOMContentLoaded', () => {
  const poly = document.getElementById('wind-graph-poly');
  const svg = document.getElementById('wind-graph-svg');
  const speedEl = document.getElementById('wind-speed');
  // Short compass label under the main wind value
  const dirShortEl = document.getElementById('wind-direction');
  // Full-word label in the meta "Direction" row
  const dirFullEl = document.getElementById('wind-direction-full');
  const avgEl = document.getElementById('wind-avg');
  const gustEl = document.getElementById('wind-gust');
  const lastTimeEl = document.getElementById('wind-last-time');
  const arrow = document.getElementById('wind-arrow');

  if (!poly || !svg) return;

  // Number of points we want to keep in the graph.
  // Higher value = denser, more detailed line.
  const MAX_POINTS = 24;
  const MIN_WIND_SPEED = 0.5; // Minimum wind speed for display (km/h)

  let windHistory = [];
  let lastUpdateTime = null;

  /**
   * Generate demo data with realistic wind patterns
   */
  function generateDemoData() {
    const arr = [];
    for (let i = 0; i < MAX_POINTS; i++) {
      // Generate realistic wind pattern with variation
      const base = 3 + Math.random() * 5; // 3–8 km/h base
      const wave = Math.sin(i / 4) * 2.5;   // gentle wave pattern
      const variation = (Math.random() - 0.5) * 1.5; // small random variation
      arr.push(Math.max(MIN_WIND_SPEED, Math.round(base + wave + variation)));
    }
    return arr;
  }

  /**
   * Smooth the graph data to reduce jitter
   */
  function smoothData(values, windowSize = 2) {
    if (values.length <= windowSize) return values;
    
    const smoothed = [];
    for (let i = 0; i < values.length; i++) {
      const start = Math.max(0, i - windowSize);
      const end = Math.min(values.length, i + windowSize + 1);
      const window = values.slice(start, end);
      const avg = window.reduce((a, b) => a + b, 0) / window.length;
      smoothed.push(Math.round(avg * 10) / 10); // Round to 1 decimal
    }
    return smoothed;
  }

  /**
   * Render the wind speed graph
   */
  function renderGraph(values) {
    if (!poly || !svg || values.length === 0) return;
    
    const width = 200; // viewBox width
    const height = 60;
    const padding = 4; // Padding from edges
    
    // Smooth the data for better visualization
    const smoothedValues = smoothData(values);
    
    // Calculate max value with some headroom for better visualization
    const rawMax = Math.max(...smoothedValues, MIN_WIND_SPEED);
    const max = Math.max(rawMax * 1.1, 5); // At least 5 km/h scale, or 10% above max
    
    // Calculate step size
    const step = values.length > 1 ? width / (values.length - 1) : width;
    
    // Generate points with better scaling
    const points = smoothedValues.map((v, i) => {
      const x = (i * step).toFixed(1);
      // Invert Y (SVG Y=0 is top, but we want higher values at top)
      const normalizedValue = Math.max(0, v / max);
      const y = (height - padding - (normalizedValue * (height - padding * 2))).toFixed(1);
      return `${x},${y}`;
    }).join(' ');
    
    poly.setAttribute('points', points);
  }

  /**
   * Update wind data and graph
   * Priority: Current weather > Forecast data > History > Demo data
   */
  function updateWind(currentWeather = null, forecastData = null) {
    let graphValues = [];
    let windSpeed = 0;
    let windDirectionShort = 'N';
    let windDirectionFull = 'North';
    let windDeg = 0;
    let windGust = 0;
    let allWindValues = []; // For calculating 24h average

    // Extract current wind data (highest priority for display)
    if (currentWeather && currentWeather.wind) {
      if (currentWeather.wind.speed !== undefined) {
        windSpeed = typeof weatherAPI !== 'undefined' 
          ? weatherAPI.msToKmh(currentWeather.wind.speed)
          : Math.round(currentWeather.wind.speed * 3.6);
      }
      
      if (currentWeather.wind.deg !== undefined) {
        windDeg = currentWeather.wind.deg;
        if (typeof weatherAPI !== 'undefined') {
          windDirectionShort = weatherAPI.degreesToCompass(currentWeather.wind.deg);
          windDirectionFull = typeof weatherAPI.degreesToCompassFull === 'function'
            ? weatherAPI.degreesToCompassFull(currentWeather.wind.deg)
            : windDirectionShort;
        }
      }
      
      if (currentWeather.wind.gust !== undefined) {
        windGust = typeof weatherAPI !== 'undefined'
          ? weatherAPI.msToKmh(currentWeather.wind.gust)
          : Math.round(currentWeather.wind.gust * 3.6);
      } else if (currentWeather.wind.speed) {
        // Estimate gust as 1.2x to 1.8x wind speed (more realistic)
        const gustMultiplier = 1.2 + (windSpeed / 50) * 0.6; // Higher speeds = higher gusts
        windGust = Math.round(windSpeed * gustMultiplier);
      }

      // Add current reading to history for tracking
      if (windSpeed >= MIN_WIND_SPEED) {
        const now = Date.now();
        // Only add if it's been at least 1 minute since last update (avoid duplicates)
        if (!lastUpdateTime || (now - lastUpdateTime) > 60000) {
          windHistory.push({
            speed: windSpeed,
            timestamp: now
          });
          // Keep only last 24 hours of data (assuming updates every 5 minutes = ~288 points max)
          const oneDayAgo = now - (24 * 60 * 60 * 1000);
          windHistory = windHistory.filter(entry => entry.timestamp > oneDayAgo);
          // Limit to MAX_POINTS for graph
          if (windHistory.length > MAX_POINTS) {
            windHistory = windHistory.slice(-MAX_POINTS);
          }
          lastUpdateTime = now;
        }
      }
    }

    // Build graph data: prefer forecast data (shows future trend), then history
    if (forecastData && forecastData.list && typeof weatherAPI !== 'undefined') {
      // Use forecast data for graph (shows upcoming wind pattern)
      const forecastList = forecastData.list.slice(0, MAX_POINTS);
      graphValues = forecastList.map(item => {
        if (item.wind && item.wind.speed !== undefined) {
          const speed = weatherAPI.msToKmh(item.wind.speed);
          allWindValues.push(speed);
          return Math.max(MIN_WIND_SPEED, speed);
        }
        return MIN_WIND_SPEED;
      });
    } else if (windHistory.length > 0) {
      // Use historical data if available
      graphValues = windHistory.map(entry => entry.speed);
      allWindValues = [...graphValues];
    } else {
      // Fallback to demo data
      graphValues = generateDemoData();
      allWindValues = [...graphValues];
    }

    // If we have current weather, prepend it to graph values for better visualization
    if (windSpeed > 0 && graphValues.length > 0) {
      // Replace first point with current reading if it's recent
      graphValues[0] = windSpeed;
    }

    // Ensure we have values for the graph
    if (graphValues.length === 0) {
      graphValues = generateDemoData();
    }

    // Render the graph
    renderGraph(graphValues);

    // Calculate statistics
    const latest = windSpeed || graphValues[graphValues.length - 1] || 0;
    
    // Calculate 24h average from all available data
    let avg = 0;
    if (allWindValues.length > 0) {
      const sum = allWindValues.reduce((a, b) => a + b, 0);
      avg = sum / allWindValues.length;
    } else if (windSpeed > 0) {
      avg = windSpeed;
    } else if (graphValues.length > 0) {
      avg = graphValues.reduce((a, b) => a + b, 0) / graphValues.length;
    }

    // Calculate gust (use actual gust or estimate)
    const calculatedGust = windGust || (windSpeed > 0 ? Math.round(windSpeed * 1.5) : Math.max(...graphValues, 0) * 1.5);

    // Update DOM elements
    if (speedEl) {
      const displaySpeed = Math.max(0, Math.round(latest));
      speedEl.innerHTML = `${displaySpeed}<span class="wind-unit">km/h</span>`;
    }
    
    if (dirShortEl) {
      dirShortEl.textContent = windDirectionShort || '---';
    }
    
    if (dirFullEl) {
      dirFullEl.textContent = windDirectionFull || '---';
    }
    
    if (avgEl) {
      avgEl.textContent = `${Math.max(0, avg).toFixed(1)} km/h`;
    }
    
    if (gustEl) {
      gustEl.textContent = `${Math.max(0, Math.round(calculatedGust))} km/h`;
    }
    
    if (lastTimeEl) {
      lastTimeEl.textContent = 'Now';
    }

    // Update wind direction arrow
    if (arrow && windDeg !== undefined) {
      arrow.style.transform = `rotate(${windDeg}deg)`;
      arrow.style.transition = 'transform 0.3s ease-out'; // Smooth rotation
    }
  }

  /**
   * Export function to update wind graph with real data
   * Called from weather-update.js when new data is available
   */
  window.updateWindGraph = function(currentWeather, forecastData) {
    updateWind(currentWeather, forecastData);
  };

  // Initial render with demo data (will be replaced when real data loads)
  updateWind();
});
