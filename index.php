<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alterna Verde Dashboard</title>
    <link rel="stylesheet" href="assets/fonts/fonts.css">
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="icon" href="resources/icon/favicon.ico">
    <link rel="stylesheet" href="assets/css/screen-responsive.css">
    <link rel="stylesheet" href="assets/css/animations.css">
</head>
<body>
    <?php 
    $loading_title = 'Loading Weather Data...';
    $loading_subtitle = 'Fetching current conditions for Santo Niño, San Pablo City';
    include 'components/loading/loading-screen.php'; 
    ?>
    <?php include 'components/header/header.php'; ?>
    <main class="dashboard-grid" role="main">
        <div class="grid-card-1">
            <div class="grid1-greeting" id="greeting-text">Good Morning! Alterna Verde Corporation</div>
            <div class="grid1-inner">
                <div class="grid1-left">
                    <div class="temp-large"><span class="temp-number" id="main-temp">00</span><span class="temp-unit">°C</span></div>
                    <div class="sun-list" aria-hidden="false">
                        <div class="sun-item">
                            <div class="sun-ico"><img src="resources/icon/grid_1/sunrise.gif" alt="Sunrise icon"></div>
                            <div class="sun-text">
                                <div class="sun-label">Sunrise</div>
                                <div class="sun-time" id="sunrise-time">00:00 AM</div>
                            </div>
                        </div>
                        <div class="sun-item">
                            <div class="sun-ico"><img src="resources/icon/grid_1/sunset.gif" alt="Sunset icon"></div>
                            <div class="sun-text">
                                <div class="sun-label">Sunset</div>
                                <div class="sun-time" id="sunset-time">00:00 PM</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="grid1-center">
                    <img class="center-graphic" id="main-weather-icon" src="resources/icon/grid_2/cloudy.gif" alt="Weather icon">
                    <div class="center-label" id="main-weather-desc">--- ---</div>
                </div>

                <aside class="grid1-side" aria-label="Local conditions">
                    <div class="side-panel">
                        <div class="side-location" id="side-location">--- ---</div>
                        <div class="side-time" id="phil-small-time">00:00 PM</div>

                        <div class="side-weather">
                            <div class="side-weather-arrow-wrap" aria-hidden="true">
                                <svg class="side-weather-arrow" id="side-weather-arrow" viewBox="0 0 24 24" width="60" height="60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M12 2 L19 12 L12 9 L5 12 Z" fill="#0D47A1" />
                                    <circle cx="12" cy="12" r="1.2" fill="#0D47A1" />
                                </svg>
                            </div>
                            <div class="side-wind" id="side-wind">00 km/h</div>
                            <div class="side-wind-direction" id="side-wind-direction-full">---</div>
                            <div class="side-humidity" id="side-humidity"><img src="resources/icon/grid_5/water-drops.gif" alt="Humidity icon" style="width:20px;height:20px;object-fit:contain"> <span id="side-humidity-value">00%</span> Humidity</div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
        <div class="grid-card-2">
            <div class="hourly-carousel" aria-label="Hourly forecast carousel">
                <div class="hourly-header">Hourly Forecast:</div>
                <div class="hourly-track-wrapper">
                    <button class="carousel-arrow left" aria-label="Previous hour" id="hour-prev">◀</button>
                    <div class="hourly-track" id="hourly-track" tabindex="0">
                        <!-- Slides injected by JS -->
                    </div>
                    <button class="carousel-arrow right" aria-label="Next hour" id="hour-next">▶</button>
                </div>
                <div class="carousel-dots" id="carousel-dots" role="tablist" aria-label="Carousel pages"></div>
            </div>
        </div>
        <div class="grid-card-3">
            <div class="clock-card">
                <div class="clock-face">
                    <div class="clock-hand hand-hour" id="ph-hour-hand"></div>
                    <div class="clock-hand hand-minute" id="ph-minute-hand"></div>
                    <div class="clock-center"></div>
                </div>
                <div class="clock-info">
                    <div class="clock-time" id="ph-time" aria-live="polite">00:00 PM</div>
                    <div class="clock-date" id="ph-date">--- ---</div>
                    <div class="clock-meta">
                        <span class="clock-location">San Pablo City</span> · Philippine Standard Time (UTC+8)
                    </div>
                </div>
            </div>
        </div>
        <div class="grid-card-4">
            <div class="wind-card" role="region" aria-label="Wind conditions">
                <div class="wind-header">
                    <div class="wind-title">Wind</div>
                    <div class="wind-sub" aria-label="Live data">Live</div>
                </div>

                <div class="wind-body">
                    <div class="wind-main">
                        <div class="wind-value" id="wind-speed" aria-live="polite" aria-label="Current wind speed">00<span class="wind-unit">km/h</span></div>
                        <div class="wind-direction" id="wind-direction" aria-label="Wind direction">---</div>
                    </div>

                    <div class="wind-visual">
                        <div class="wind-arrow-wrap" aria-hidden="true">
                            <svg class="wind-arrow" id="wind-arrow" viewBox="0 0 24 24" width="48" height="48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M12 2 L19 12 L12 9 L5 12 Z" fill="#0D47A1" />
                                <circle cx="12" cy="12" r="1.2" fill="#0D47A1" />
                            </svg>
                        </div>
                        <div class="wind-graph" aria-hidden="true">
                            <svg id="wind-graph-svg" viewBox="0 0 200 60" preserveAspectRatio="none" class="wind-graph-svg" xmlns="http://www.w3.org/2000/svg" aria-label="Wind speed graph over time">
                                <title>Wind Speed History</title>
                                <polyline id="wind-graph-poly" points="" fill="none" stroke="#0D47A1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="wind-meta" role="group" aria-label="Wind statistics">
                    <div class="meta-item">
                        <div class="meta-label">Avg (24h)</div>
                        <div class="meta-value" id="wind-avg" aria-label="24 hour average wind speed">00.0 km/h</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Direction</div>
                        <div class="meta-value" id="wind-direction-full" aria-label="Full wind direction">---</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Gust</div>
                        <div class="meta-value" id="wind-gust" aria-label="Wind gust speed">00.0 km/h</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Recorded</div>
                        <div class="meta-value" id="wind-last-time" aria-label="Last update time">Now</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="grid-card-5">
            <div class="summary-inner" role="group" aria-label="Environmental summary">
                <div class="metric">
                    <div class="metric-icon" aria-hidden="true">
                        <img src="resources/icon/grid_5/water-drops.gif" alt="" aria-hidden="true">
                    </div>
                    <div class="metric-value" id="humidity-value">00%</div>
                    <div class="metric-label">Humidity</div>
                </div>

                <div class="metric">
                    <div class="metric-icon" aria-hidden="true">
                        <img src="resources/icon/grid_5/resilience.gif" alt="" aria-hidden="true">
                    </div>
                    <div class="metric-value" id="pressure-value">0000.0 kPa</div>
                    <div class="metric-label">AP</div>
                </div>

                <div class="metric">
                    <div class="metric-icon" aria-hidden="true">
                        <img src="resources/icon/grid_5/uv-protection.gif" alt="" aria-hidden="true">
                    </div>
                    <div class="metric-value" id="uv-value">00</div>
                    <div class="metric-label">UV</div>
                </div>

                <div class="metric">
                    <div class="metric-icon" aria-hidden="true">
                        <img src="resources/icon/grid_5/hot-water.gif" alt="" aria-hidden="true">
                    </div>
                    <div class="metric-value" id="heat-index-value">00°C</div>
                    <div class="metric-label">Heat Index</div>
                </div>
            </div>
        </div>
    </main>
    <script src="assets/js/page-loader.js"></script>
    <script src="assets/js/config.js"></script>
    <script src="assets/js/weather-api.js"></script>
    <script src="assets/js/weather-update.js"></script>
    <script src="assets/js/animations.js"></script>
    <script src="assets/js/hourly-carousel.js"></script>
    <script src="assets/js/clock.js"></script>
    <script src="assets/js/wind-graph.js"></script>
</body>
</html>
