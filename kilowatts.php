<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Electric Nose Intelligence - Alterna Verde Dashboard</title>
    <link rel="stylesheet" href="assets/fonts/fonts.css">
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="icon" href="resources/icon/favicon.ico">
    <link rel="stylesheet" href="assets/css/screen-responsive.css">
    <link rel="stylesheet" href="assets/css/animations.css">
</head>
<body class="nose-body">
    <?php 
    $loading_title = 'Initializing E-Nose Network...';
    $loading_subtitle = 'Synchronizing volatile compound profiles';
    include 'components/loading/loading-screen.php'; 
    ?>
    <?php include 'components/header/header.php'; ?>

    <main class="nose-main">
        <section class="nose-header">
            <div class="nose-header-text">
                <p class="nose-label">Alterna Verde · Smart Odor Intelligence</p>
                <h1>Electric Nose Control Room</h1>
                <p class="nose-subtitle">
                    Real-time monitoring for volatile organic compounds, odor thresholds, and sensor network health
                    across Santo Niño operations.
                </p>
                <div class="nose-badges">
                    <span class="nose-badge live">Live Capture</span>
                    <span class="nose-badge secure">ISO 16000 Compliant</span>
                </div>
            </div>
            <div class="nose-header-cta">
                <div class="cta-stat">
                    <span class="cta-label">Network Availability</span>
                    <span class="cta-value" id="nose-network-uptime">99.4%</span>
                </div>
                <div class="cta-stat">
                    <span class="cta-label">Sampling Interval</span>
                    <span class="cta-value">15 s</span>
                </div>
            </div>
        </section>

        <section class="nose-kpi-grid" aria-label="Key odor metrics">
            <article class="nose-kpi-card">
                <header>
                    <p>VOC Composite Index</p>
                    <span class="kpi-trend" id="nose-voc-trend">+2.1%</span>
                </header>
                <div class="kpi-value">
                    <span id="nose-voc-index">142</span>
                    <small>ppb</small>
                </div>
                <footer>Target Envelope · 80 - 160 ppb</footer>
            </article>
            <article class="nose-kpi-card critical">
                <header>
                    <p>Odor Intensity</p>
                    <span class="kpi-trend" id="nose-odor-trend">Stable</span>
                </header>
                <div class="kpi-value">
                    <span id="nose-odor-intensity">3.4</span>
                    <small>OU/m³</small>
                </div>
                <footer>Alert Threshold · 5.0 OU/m³</footer>
            </article>
            <article class="nose-kpi-card">
                <header>
                    <p>Air Quality Index</p>
                    <span class="kpi-trend" id="nose-aqi-trend">Green</span>
                </header>
                <div class="kpi-value">
                    <span id="nose-air-quality">41</span>
                    <small>AQI</small>
                </div>
                <footer>Environmental Quality · Good</footer>
            </article>
            <article class="nose-kpi-card">
                <header>
                    <p>Calibration Status</p>
                    <span class="kpi-trend" id="nose-calibration-trend">Due in 12d</span>
                </header>
                <div class="kpi-value">
                    <span id="nose-calibration">Oct 20, 08:00</span>
                </div>
                <footer>Auto-verification every 72 hours</footer>
            </article>
        </section>

        <section class="nose-grid">
            <article class="nose-card wide" aria-label="Compound signatures">
                <header>
                    <div>
                        <p>Compound Signatures</p>
                        <h2>Detected VOC Spectrum</h2>
                    </div>
                    <button class="nose-pill">Download Report</button>
                </header>
                <div class="compound-levels" id="nose-compound-levels"></div>
                <div class="nose-divider"></div>
                <div class="nose-trend">
                    <div class="nose-trend-meta">
                        <p class="nose-trend-label">Last 24 hours</p>
                        <p class="nose-trend-value" id="nose-trend-highlight">+6.2% VOC drift</p>
                    </div>
                    <svg viewBox="0 0 320 120" preserveAspectRatio="none" role="img" aria-label="VOC trend sparkline">
                        <path id="nose-trend-path" d="" />
                    </svg>
                </div>
            </article>

            <article class="nose-card" aria-label="Sensor health matrix">
                <header>
                    <div>
                        <p>Sensor Matrix</p>
                        <h2>Device Health</h2>
                    </div>
                    <span class="nose-pill passive" id="nose-sensor-count">6 nodes</span>
                </header>
                <table class="nose-table">
                    <thead>
                        <tr>
                            <th>Node</th>
                            <th>Zone</th>
                            <th>Compound Focus</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="nose-sensor-table"></tbody>
                </table>
            </article>

            <article class="nose-card" aria-label="Alerts and interventions">
                <header>
                    <div>
                        <p>Interventions</p>
                        <h2>Recent Actions</h2>
                    </div>
                    <span class="nose-pill warning" id="nose-alert-count">2 open alerts</span>
                </header>
                <ul class="nose-timeline" id="nose-timeline"></ul>
            </article>
        </section>

        <section class="nose-secondary-grid">
            <article class="nose-card" aria-label="Compliance checklist">
                <header>
                    <div>
                        <p>Compliance</p>
                        <h2>IAQ Checklist</h2>
                    </div>
                    <span class="nose-pill success">92% Complete</span>
                </header>
                <div class="checklist" id="nose-checklist"></div>
            </article>

            <article class="nose-card" aria-label="Sampling schedule">
                <header>
                    <div>
                        <p>Sampling Cadence</p>
                        <h2>Network Schedule</h2>
                    </div>
                    <span class="nose-pill passive">UTC+8 aligned</span>
                </header>
                <div class="schedule-grid" id="nose-schedule"></div>
            </article>
        </section>
    </main>

    <script src="assets/js/page-loader.js"></script>
    <script src="assets/js/electric-nose.js"></script>
</body>
</html>


