document.addEventListener('DOMContentLoaded', () => {
    const overviewEls = {
        vocIndex: document.getElementById('nose-voc-index'),
        vocTrend: document.getElementById('nose-voc-trend'),
        odorIntensity: document.getElementById('nose-odor-intensity'),
        odorTrend: document.getElementById('nose-odor-trend'),
        airQuality: document.getElementById('nose-air-quality'),
        aqiTrend: document.getElementById('nose-aqi-trend'),
        calibration: document.getElementById('nose-calibration'),
        calibrationTrend: document.getElementById('nose-calibration-trend'),
        networkUptime: document.getElementById('nose-network-uptime'),
        alertCount: document.getElementById('nose-alert-count'),
        sensorCount: document.getElementById('nose-sensor-count'),
        trendHighlight: document.getElementById('nose-trend-highlight')
    };

    const sections = {
        compounds: document.getElementById('nose-compound-levels'),
        trendPath: document.getElementById('nose-trend-path'),
        sensorTable: document.getElementById('nose-sensor-table'),
        timeline: document.getElementById('nose-timeline'),
        checklist: document.getElementById('nose-checklist'),
        schedule: document.getElementById('nose-schedule')
    };

    if (!sections.compounds) return; // Page not loaded

    const dataModel = {
        overview: {
            vocIndex: 142,
            vocTrend: 2.1,
            odorIntensity: 3.4,
            odorTrend: 'Stable',
            airQuality: 41,
            aqiTrend: 'Green',
            calibration: 'Oct 20, 08:00',
            calibrationTrend: 'Due in 12d',
            networkUptime: 99.4
        },
        compounds: [
            { label: 'Benzene', value: 62, target: 120 },
            { label: 'Toluene', value: 48, target: 110 },
            { label: 'Ammonia', value: 32, target: 80 },
            { label: 'Sulfur', value: 28, target: 60 },
            { label: 'Ethanol', value: 54, target: 100 }
        ],
        sensors: [
            { id: 'EN-01', zone: 'Fermentation Hall', focus: 'Alcohols', status: 'ok' },
            { id: 'EN-02', zone: 'Waste Bay', focus: 'Sulfuric', status: 'alert' },
            { id: 'EN-03', zone: 'QA Lab', focus: 'Aromatics', status: 'ok' },
            { id: 'EN-04', zone: 'Cooling Tower', focus: 'Amines', status: 'drift' },
            { id: 'EN-05', zone: 'Logistics Dock', focus: 'Hydrocarbons', status: 'ok' },
            { id: 'EN-06', zone: 'Bio Chamber', focus: 'Methane', status: 'ok' }
        ],
        timeline: [
            { time: '09:05', title: 'VOC Sweep Completed', detail: 'Full compound panel within tolerance across Node EN-03.', severity: 'info' },
            { time: '08:42', title: 'Drift Watch', detail: 'Node EN-04 flagged mild baseline drift. Auto-calibration scheduled.', severity: 'warning' },
            { time: '07:55', title: 'Filter Replacement', detail: 'Sulfur scrubber media swapped on Node EN-02.', severity: 'action' }
        ],
        checklist: [
            { task: 'Baseline drift verification', status: 'Complete' },
            { task: 'Humidity compensation tuning', status: 'In Progress' },
            { task: 'Media saturation audit', status: 'Pending' },
            { task: 'Emergency vent test', status: 'Complete' }
        ],
        schedule: [
            { window: '00:00 · 06:00', mode: 'Night purge scan' },
            { window: '06:00 · 12:00', mode: 'Production ramp capture' },
            { window: '12:00 · 18:00', mode: 'Peak odor guard' },
            { window: '18:00 · 24:00', mode: 'Settlement sampling' }
        ],
        trend: [112, 118, 127, 130, 126, 134, 138, 140, 139, 141, 144, 142]
    };

    const severityToLabel = {
        info: 'Resolved',
        warning: 'Monitoring',
        action: 'Actioned'
    };

    const formatNumber = (value, decimals = 1) => {
        if (value === null || value === undefined || Number.isNaN(value)) {
            return '--';
        }
        return Number.parseFloat(value).toFixed(decimals);
    };

    const formatTrend = value => {
        const prefix = value >= 0 ? '+' : '';
        return `${prefix}${formatNumber(value, 1)}%`;
    };

    function renderOverview() {
        overviewEls.vocIndex.textContent = formatNumber(dataModel.overview.vocIndex, 1);
        overviewEls.vocTrend.textContent = formatTrend(dataModel.overview.vocTrend);
        overviewEls.odorIntensity.textContent = formatNumber(dataModel.overview.odorIntensity, 1);
        overviewEls.odorTrend.textContent = dataModel.overview.odorTrend;
        overviewEls.airQuality.textContent = Math.round(dataModel.overview.airQuality);
        overviewEls.aqiTrend.textContent = dataModel.overview.aqiTrend;
        overviewEls.calibration.textContent = dataModel.overview.calibration;
        overviewEls.calibrationTrend.textContent = dataModel.overview.calibrationTrend;
        overviewEls.networkUptime.textContent = `${formatNumber(dataModel.overview.networkUptime, 1)}%`;
    }

    function renderCompounds() {
        sections.compounds.innerHTML = '';
        dataModel.compounds.forEach(compound => {
            const row = document.createElement('div');
            row.className = 'compound-row';
            row.innerHTML = `
                <span class="compound-label">${compound.label}</span>
                <div class="compound-bar">
                    <span style="width:${Math.min((compound.value / compound.target) * 100, 100)}%"></span>
                </div>
                <span class="compound-value">${compound.value} / ${compound.target} ppb</span>
            `;
            sections.compounds.appendChild(row);
        });
    }

    function renderTrend() {
        const points = dataModel.trend;
        const width = 320;
        const height = 120;
        const max = Math.max(...points);
        const min = Math.min(...points);
        const range = max - min || 1;

        const coords = points.map((value, index) => {
            const x = (index / (points.length - 1)) * width;
            const normalized = (value - min) / range;
            const y = height - (normalized * (height - 10)) - 5;
            return `${x.toFixed(2)},${y.toFixed(2)}`;
        });

        sections.trendPath.setAttribute('d', `M${coords.join(' L ')}`);
        const delta = ((points[points.length - 1] - points[0]) / points[0]) * 100;
        overviewEls.trendHighlight.textContent = `${delta >= 0 ? '+' : ''}${formatNumber(delta, 1)}% VOC drift`;
    }

    function renderSensors() {
        sections.sensorTable.innerHTML = '';
        dataModel.sensors.forEach(sensor => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${sensor.id}</td>
                <td>${sensor.zone}</td>
                <td>${sensor.focus}</td>
                <td><span class="nose-status ${sensor.status}">${sensor.status}</span></td>
            `;
            sections.sensorTable.appendChild(tr);
        });
        overviewEls.sensorCount.textContent = `${dataModel.sensors.length} nodes`;
    }

    function renderTimeline() {
        sections.timeline.innerHTML = '';
        dataModel.timeline.forEach(entry => {
            const li = document.createElement('li');
            li.innerHTML = `
                <time>${entry.time}</time>
                <div class="timeline-body">
                    <h3>${entry.title}</h3>
                    <p>${entry.detail}</p>
                </div>
            `;
            sections.timeline.appendChild(li);
        });
        const alertCount = dataModel.timeline.filter(item => item.severity !== 'info').length;
        overviewEls.alertCount.textContent = `${alertCount} open alerts`;
    }

    function renderChecklist() {
        sections.checklist.innerHTML = '';
        dataModel.checklist.forEach(item => {
            const row = document.createElement('div');
            row.className = 'checklist-item';
            row.innerHTML = `
                <span>${item.task}</span>
                <span class="status">${item.status}</span>
            `;
            sections.checklist.appendChild(row);
        });
    }

    function renderSchedule() {
        sections.schedule.innerHTML = '';
        dataModel.schedule.forEach(slot => {
            const card = document.createElement('div');
            card.className = 'schedule-card';
            card.innerHTML = `
                <h4>Window</h4>
                <p class="window">${slot.window}</p>
                <p class="mode">${slot.mode}</p>
            `;
            sections.schedule.appendChild(card);
        });
    }

    function simulateUpdate() {
        const change = (Math.random() * 4 - 2);
        dataModel.overview.vocIndex = Math.max(90, Math.min(180, dataModel.overview.vocIndex + change));
        dataModel.overview.vocTrend = (change / dataModel.overview.vocIndex) * 100;

        dataModel.overview.odorIntensity = Math.max(2.2, Math.min(4.8, dataModel.overview.odorIntensity + (Math.random() * 0.3 - 0.15)));
        dataModel.overview.airQuality = Math.max(30, Math.min(70, dataModel.overview.airQuality + Math.round(Math.random() * 6 - 3)));
        dataModel.overview.networkUptime = 99 + Math.random();

        const shifted = dataModel.trend.slice(1);
        shifted.push(dataModel.overview.vocIndex);
        dataModel.trend = shifted;

        renderOverview();
        renderTrend();
    }

    renderOverview();
    renderCompounds();
    renderTrend();
    renderSensors();
    renderTimeline();
    renderChecklist();
    renderSchedule();

    setInterval(simulateUpdate, 15000);
});


