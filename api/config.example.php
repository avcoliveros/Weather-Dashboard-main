<?php
/**
 * Server-Side API Configuration - EXAMPLE FILE
 * 
 * ⚠️ SETUP INSTRUCTIONS:
 * 1. Copy this file and rename it to config.php
 * 2. Replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key
 * 3. Get your free API key from: https://openweathermap.org/api
 * 4. The config.php file is already in .gitignore and will not be committed
 * 
 * For production, use environment variables instead of hardcoded keys:
 * define('OPENWEATHER_API_KEY', getenv('OPENWEATHER_API_KEY'));
 */

// OpenWeatherMap API Key
// ⚠️ REPLACE THIS WITH YOUR ACTUAL API KEY
define('OPENWEATHER_API_KEY', 'YOUR_API_KEY_HERE');

// API Configuration
define('OPENWEATHER_BASE_URL', 'https://api.openweathermap.org/data/2.5');
define('OPENWEATHER_UNITS', 'metric'); // 'metric' for Celsius, 'imperial' for Fahrenheit
define('OPENWEATHER_LANGUAGE', 'en');

// Rate limiting (optional - prevent abuse)
define('RATE_LIMIT_ENABLED', false); // Set to true to enable rate limiting
define('RATE_LIMIT_REQUESTS', 60); // Max requests per time window
define('RATE_LIMIT_WINDOW', 60); // Time window in seconds

// CORS settings (adjust for production)
header('Access-Control-Allow-Origin: *'); // Change to specific domain in production
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

