<?php
/**
 * Weather API Proxy
 * 
 * Secure backend proxy for OpenWeatherMap API calls.
 * Keeps API key on server-side only.
 * 
 * Endpoints:
 * - GET /api/weather.php?type=current&lat=14.0527&lon=121.3630
 * - GET /api/weather.php?type=forecast&lat=14.0527&lon=121.3630
 */

// Load configuration
require_once __DIR__ . '/config.php';

// Set JSON response header
header('Content-Type: application/json');

// Validate API key is configured
if (!defined('OPENWEATHER_API_KEY') || empty(OPENWEATHER_API_KEY) || OPENWEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
    http_response_code(500);
    echo json_encode([
        'error' => true,
        'message' => 'API key not configured. Please configure OPENWEATHER_API_KEY in api/config.php'
    ]);
    exit;
}

// Get request parameters
$type = $_GET['type'] ?? 'current'; // 'current' or 'forecast'
$lat = $_GET['lat'] ?? null;
$lon = $_GET['lon'] ?? null;
$city = $_GET['city'] ?? null;
$country = $_GET['country'] ?? null;

// Validate required parameters
if ($type === 'current' || $type === 'forecast') {
    // Validate coordinates or city/country
    if (($lat === null || $lon === null) && ($city === null || $country === null)) {
        http_response_code(400);
        echo json_encode([
            'error' => true,
            'message' => 'Missing required parameters. Provide either lat/lon or city/country'
        ]);
        exit;
    }
} else {
    http_response_code(400);
    echo json_encode([
        'error' => true,
        'message' => 'Invalid type parameter. Use "current" or "forecast"'
    ]);
    exit;
}

// Build OpenWeatherMap API URL
$endpoint = $type === 'forecast' ? 'forecast' : 'weather';
$apiUrl = OPENWEATHER_BASE_URL . '/' . $endpoint . '?';
$apiUrl .= 'appid=' . urlencode(OPENWEATHER_API_KEY);
$apiUrl .= '&units=' . urlencode(OPENWEATHER_UNITS);
$apiUrl .= '&lang=' . urlencode(OPENWEATHER_LANGUAGE);

// Add location parameters (prefer coordinates)
if ($lat !== null && $lon !== null) {
    $apiUrl .= '&lat=' . urlencode($lat);
    $apiUrl .= '&lon=' . urlencode($lon);
} else {
    $apiUrl .= '&q=' . urlencode($city . ',' . $country);
}

// Make API request
$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'timeout' => 10,
        'ignore_errors' => true,
        'header' => "Accept: application/json\r\n"
    ]
]);

$response = @file_get_contents($apiUrl, false, $context);

// Handle errors
if ($response === false) {
    $error = error_get_last();
    http_response_code(503);
    echo json_encode([
        'error' => true,
        'message' => 'Failed to fetch weather data from OpenWeatherMap API. ' . ($error ? $error['message'] : 'Network error or timeout.'),
        'code' => 'network_error'
    ]);
    exit;
}

// Parse response
$data = json_decode($response, true);

// Check if JSON parsing failed
if ($data === null && json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(500);
    echo json_encode([
        'error' => true,
        'message' => 'Invalid JSON response from weather API. ' . json_last_error_msg(),
        'code' => 'json_error',
        'raw_response' => substr($response, 0, 200) // First 200 chars for debugging
    ]);
    exit;
}

// Check for API errors (OpenWeatherMap returns 'cod' field for errors)
// Note: 'cod' can be a string or integer, and forecast endpoint might have different structure
if (isset($data['cod'])) {
    $code = is_numeric($data['cod']) ? (int)$data['cod'] : $data['cod'];
    // 200 means success, but it can be string "200" or integer 200
    if ($code !== 200 && $code !== '200') {
        $statusCode = is_numeric($code) ? (int)$code : 500;
        // Ensure status code is in valid HTTP range
        if ($statusCode < 100 || $statusCode >= 600) {
            $statusCode = 500;
        }
        http_response_code($statusCode);
        echo json_encode([
            'error' => true,
            'message' => $data['message'] ?? 'Weather API error',
            'code' => $code,
            'details' => isset($data['message']) ? $data['message'] : 'Unknown error from OpenWeatherMap API'
        ]);
        exit;
    }
}

// Additional check: if response is empty or doesn't have expected structure
if (empty($data)) {
    http_response_code(500);
    echo json_encode([
        'error' => true,
        'message' => 'Empty response from weather API',
        'code' => 'empty_response'
    ]);
    exit;
}

// Return successful response
http_response_code(200);
echo $response;

