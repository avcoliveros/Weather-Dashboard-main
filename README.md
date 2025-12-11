# Alterna Verde Dashboard

A modern, responsive weather dashboard for the Alterna Verde project. Features real-time weather data, hourly forecasts, live clock, and wind visualization with a beautiful, accessible interface.

## Features

- 🌤️ **Real-time Weather Data** - Current conditions from OpenWeatherMap API for Santo Niño, San Pablo City
- 📊 **Hourly Forecast Carousel** - 20-hour forecast (5am-midnight) with infinite looping carousel
- 🕐 **Live Clock** - Real-time clock displaying Philippines timezone (Asia/Manila)
- 💨 **Wind Visualization** - Live wind data with direction arrow and historical graph
- 📱 **Fully Responsive Design** - Fluid typography and spacing using CSS clamp() for seamless scaling
- 🎨 **Enhanced Weather Icons** - Detailed icon mapping (snow, drizzle, mist, night-cloudy, scattered-clouds, snow-storm)
- ♿ **Accessible** - ARIA labels, keyboard navigation, and reduced motion support
- 🎬 **Smooth Animations** - Elegant page-load animations with staggered effects
- 🔄 **Auto-sync** - Hourly carousel automatically syncs current hour with main weather display

## Project Structure

```
Weather-Dashboard-main/
├── index.php                  # Main dashboard HTML
├── assets/
│   ├── css/
│   │   ├── styles.css        # Main stylesheet with fluid responsive design
│   │   ├── screen-responsive.css # Additional responsive breakpoints
│   │   └── animations.css    # Animation styles
│   ├── js/
│   │   ├── config.js         # API configuration (ADD YOUR API KEY HERE)
│   │   ├── weather-api.js    # Weather API service with enhanced icon mapping
│   │   ├── weather-update.js # Main weather update controller
│   │   ├── hourly-carousel.js # Hourly forecast carousel with infinite loop
│   │   ├── wind-graph.js     # Wind visualization
│   │   ├── clock.js          # Live clock
│   │   └── animations.js     # Page animations
│   └── fonts/
│       └── fonts.css         # System font configuration
├── resources/
│   ├── icon/                 # Weather icons and logos
│   └── images/               # Background images
├── API_SETUP.md             # API setup instructions
└── README.md                # This file
```

## Getting Started

### Prerequisites

- Web server with PHP support (XAMPP, WAMP, MAMP, or similar)
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for weather API)

### Installation

1. **Clone or Download** the project to your web server directory
   ```
   C:\xampp\htdocs\Weather-Dashboard-main\
   ```

2. **Configure Weather API** (Required for real weather data)
   - See [API_SETUP.md](API_SETUP.md) for detailed instructions
   - Quick setup:
     1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
     2. Open `assets/js/config.js`
     3. Replace `'YOUR_API_KEY_HERE'` with your API key

3. **Start Your Server**
   - Start XAMPP/WAMP/MAMP
   - Ensure Apache is running

4. **Open in Browser**
   ```
   http://localhost/Weather-Dashboard-main/index.php
   ```

## Configuration

### Weather API Setup

**⚠️ IMPORTANT:** The dashboard requires an OpenWeatherMap API key to display real weather data.

1. Get your free API key: [https://openweathermap.org/api](https://openweathermap.org/api)
2. Edit `assets/js/config.js` and add your API key
3. See [API_SETUP.md](API_SETUP.md) for complete setup guide

### Customize Location

Edit `assets/js/config.js`:

```javascript
// Default location: Santo Niño, San Pablo City, Laguna, Philippines
DEFAULT_CITY: 'Santo Niño, San Pablo City',
DEFAULT_COUNTRY: 'PH',
// Coordinates (more reliable than city names)
lat: 14.052715243315513,
lon: 121.36301029071926,
```

### Update Interval

Change how often weather data refreshes (in milliseconds):

```javascript
UPDATE_INTERVAL: 300000, // 5 minutes (default)
```

## Features Breakdown

### Grid Card 1: Main Weather Display
- Current temperature
- Weather condition with icon
- Sunrise/sunset times
- Side panel with location and conditions

### Grid Card 2: Hourly Forecast
- Interactive carousel showing 20 hours (5am to midnight)
- Military time format (24-hour, e.g., 05:00, 13:00, 23:00)
- Temperature, weather icons, wind speed
- Infinite looping carousel (wraps from end to beginning)
- Auto-play with pause on hover
- Keyboard navigation support
- Current hour automatically syncs with Grid 1 weather data

### Grid Card 3: Live Clock
- Analog clock face
- Digital time display
- Date and location information
- Updates every second

### Grid Card 4: Wind Data
- Current wind speed and direction
- Visual wind direction arrow
- Historical wind speed graph
- Average, gust, and current readings

### Grid Card 5: Environmental Metrics
- Humidity percentage
- Atmospheric pressure
- UV Index
- Heat Index

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Weather Data Not Loading
- Check that your API key is configured in `config.js`
- Verify internet connection
- Check browser console (F12) for error messages
- See [API_SETUP.md](API_SETUP.md) for detailed troubleshooting

### Styling Issues
- Clear browser cache
- Ensure all CSS files are loading correctly
- Check file paths are correct

### JavaScript Errors
- Open browser console (F12) to see error messages
- Verify all script files are loading in correct order
- Check that API key is properly formatted

## Customization

### Colors
Edit `assets/css/styles.css` to change color scheme. Main colors:
- Primary: `#0D47A1`
- Secondary: `#1976D2`
- Accent: `#2196F3`

### Fonts
The dashboard uses system fonts (Inter, Segoe UI, Tahoma, Geneva, Verdana, sans-serif). To customize, edit `assets/fonts/fonts.css` and update the `--ui-font` CSS variable.

### Icons
The dashboard includes enhanced weather icons in `resources/icon/grid_2/`:
- `sun.gif` - Clear sky
- `scattered-clouds.gif` - Scattered clouds (day)
- `night-cloudy.gif` - Cloudy conditions (night)
- `cloudy.gif` - Broken/overcast clouds
- `drizzle.gif` - Light rain/drizzle
- `rain.gif` - Moderate/heavy rain
- `storm.gif` - Thunderstorms
- `snow.gif` - Snow
- `snow-storm.gif` - Heavy snow/snow storm
- `mist.png` - Mist/fog

Icons are automatically mapped based on OpenWeatherMap weather conditions and IDs.

## API Documentation

For API integration details, see:
- `assets/js/weather-api.js` - API service implementation
- `assets/js/weather-update.js` - Update controller
- [API_SETUP.md](API_SETUP.md) - Setup instructions

## Development

### File Overview

- **config.js** - Configuration and API settings
- **weather-api.js** - OpenWeatherMap API wrapper class
- **weather-update.js** - Main controller for fetching and updating UI
- **hourly-carousel.js** - Carousel component with forecast integration
- **wind-graph.js** - Wind data visualization
- **clock.js** - Real-time clock with timezone support

## License

This project is provided under the MIT License. See `LICENSE` for details.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons and graphics: Alterna Verde project assets

## Support

For issues or questions:
1. Check [API_SETUP.md](API_SETUP.md) for API-related issues
2. Review browser console for error messages
3. Verify all files are in correct locations

---

**Note:** This dashboard requires an active OpenWeatherMap API key to function. The free tier provides more than enough calls for personal use.

## Recent Updates

- ✅ **Enhanced Icon System** - Added detailed weather icon mapping (snow, drizzle, mist, night-cloudy, etc.)
- ✅ **Infinite Looping Carousel** - Hourly forecast carousel now loops continuously
- ✅ **Responsive Design Improvements** - Fluid typography and spacing using CSS clamp() for better scaling
- ✅ **Current Weather Sync** - Hourly carousel automatically syncs current hour with main weather display
- ✅ **System Fonts** - Switched to system fonts for better performance and compatibility
- ✅ **Location Configuration** - Pre-configured for Santo Niño, San Pablo City, Laguna, Philippines

