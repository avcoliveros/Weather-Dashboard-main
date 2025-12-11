<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gas Management - Alterna Verde Dashboard</title>
    <link rel="stylesheet" href="assets/fonts/fonts.css">
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="icon" href="resources/icon/favicon.ico">
    <link rel="stylesheet" href="assets/css/screen-responsive.css">
    <link rel="stylesheet" href="assets/css/animations.css">
</head>
<body>
    <?php 
    $loading_title = 'Loading Gas Data...';
    $loading_subtitle = 'Fetching gas consumption and monitoring data';
    include 'components/loading/loading-screen.php'; 
    ?>
    <?php include 'components/header/header.php'; ?>
    
    <main class="gas-main">
        <div class="gas-container">
            <div class="gas-grid">
                <div class="gas-card">
                    <div class="gas-card-header">
                        <h2>Consumption Status</h2>
                        <span class="gas-badge live">Live</span>
                    </div>
                    <div class="gas-card-content">
                        <div class="gas-stat">
                            <div class="gas-stat-label">Today's Consumption</div>
                            <div class="gas-stat-value">-- m³</div>
                        </div>
                        <div class="gas-stat">
                            <div class="gas-stat-label">Weekly Total</div>
                            <div class="gas-stat-value">-- m³</div>
                        </div>
                        <div class="gas-stat">
                            <div class="gas-stat-label">Monthly Total</div>
                            <div class="gas-stat-value">-- m³</div>
                        </div>
                    </div>
                </div>

                <div class="gas-card">
                    <div class="gas-card-header">
                        <h2>Usage Rate</h2>
                    </div>
                    <div class="gas-card-content">
                        <div class="gas-stat">
                            <div class="gas-stat-label">Average Daily</div>
                            <div class="gas-stat-value">-- m³</div>
                        </div>
                        <div class="gas-stat">
                            <div class="gas-stat-label">Peak Hour</div>
                            <div class="gas-stat-value">-- m³</div>
                        </div>
                        <div class="gas-stat">
                            <div class="gas-stat-label">Efficiency</div>
                            <div class="gas-stat-value">-- %</div>
                        </div>
                    </div>
                </div>

                <div class="gas-card">
                    <div class="gas-card-header">
                        <h2>Gas Categories</h2>
                    </div>
                    <div class="gas-card-content">
                        <div class="gas-category">
                            <div class="gas-category-label">Natural Gas</div>
                            <div class="gas-category-bar">
                                <div class="gas-category-fill" style="width: 0%"></div>
                            </div>
                            <div class="gas-category-value">-- m³</div>
                        </div>
                        <div class="gas-category">
                            <div class="gas-category-label">LPG</div>
                            <div class="gas-category-bar">
                                <div class="gas-category-fill" style="width: 0%"></div>
                            </div>
                            <div class="gas-category-value">-- m³</div>
                        </div>
                        <div class="gas-category">
                            <div class="gas-category-label">Biogas</div>
                            <div class="gas-category-bar">
                                <div class="gas-category-fill" style="width: 0%"></div>
                            </div>
                            <div class="gas-category-value">-- m³</div>
                        </div>
                        <div class="gas-category">
                            <div class="gas-category-label">CNG</div>
                            <div class="gas-category-bar">
                                <div class="gas-category-fill" style="width: 0%"></div>
                            </div>
                            <div class="gas-category-value">-- m³</div>
                        </div>
                    </div>
                </div>

                <div class="gas-card">
                    <div class="gas-card-header">
                        <h2>Monitoring Schedule</h2>
                    </div>
                    <div class="gas-card-content">
                        <div class="gas-schedule-item">
                            <div class="gas-schedule-day">Monday</div>
                            <div class="gas-schedule-time">8:00 AM</div>
                            <div class="gas-schedule-type">Reading</div>
                        </div>
                        <div class="gas-schedule-item">
                            <div class="gas-schedule-day">Wednesday</div>
                            <div class="gas-schedule-time">8:00 AM</div>
                            <div class="gas-schedule-type">Maintenance</div>
                        </div>
                        <div class="gas-schedule-item">
                            <div class="gas-schedule-day">Friday</div>
                            <div class="gas-schedule-time">8:00 AM</div>
                            <div class="gas-schedule-type">Inspection</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <script src="assets/js/page-loader.js"></script>
</body>
</html>

