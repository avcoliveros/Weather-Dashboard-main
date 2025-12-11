document.addEventListener('DOMContentLoaded', function(){
    const track = document.getElementById('hourly-track');
    const prevBtn = document.getElementById('hour-prev');
    const nextBtn = document.getElementById('hour-next');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!track) return;

    let hourlyForecastData = [];
    let totalSlides = 20; // 5am to midnight = 20 hours

    // Determine slidesPerView based on current width
    function slidesPerView() {
        return window.innerWidth <= 768 ? 1 : 3;
    }

    // Create slides from forecast data or fallback to dummy data.
    // Optionally accepts currentWeather so the tile for the *current hour*
    // matches Grid 1 (main card) for Santo Niño.
    function buildSlides(forecastData = null, currentWeather = null) {
        track.innerHTML = '';
        
        // If forecast data is available, use it; otherwise use dummy data
        if (forecastData && typeof weatherAPI !== 'undefined') {
            hourlyForecastData = weatherAPI.getHourlyForecast(forecastData, 20); // 5am to midnight = 20 hours
            totalSlides = hourlyForecastData.length || 20;
        } else {
            // Fallback: create dummy data from 5am to midnight (00:00)
            hourlyForecastData = [];
            // Create 20 hours: 5am (05:00) to midnight (00:00)
            for (let i = 0; i < 20; i++) {
                const hour = (5 + i) % 24; // Start at 5, wrap to 0 at midnight
                hourlyForecastData.push({
                    hour: hour,
                    timeString: hour.toString().padStart(2,'0') + ':00',
                    temp: 24 + Math.floor(Math.random() * 8),
                    iconUrl: 'resources/icon/grid_2/cloudy.gif',
                    description: 'Partly Cloudy',
                    windSpeed: Math.floor(Math.random() * 10) + 1,
                    windDir: 'NE',
                    humidity: 60 + Math.floor(Math.random() * 20)
                });
            }
            totalSlides = hourlyForecastData.length;
        }

        // If we also have the current weather, make sure the tile that corresponds
        // to the *current Philippines hour* reflects exactly the same data as Grid 1.
        // This keeps the user from seeing two different values for the same site/time.
        if (currentWeather && currentWeather.main && hourlyForecastData.length) {
            try {
                const now = new Date();
                const phTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
                const currentHour = phTime.getHours(); // 0–23

                const matchIndex = hourlyForecastData.findIndex(
                    item => typeof item.hour === 'number' && item.hour === currentHour
                );

                if (matchIndex !== -1) {
                    const hw = hourlyForecastData[matchIndex];
                    const weather = (currentWeather.weather && currentWeather.weather[0]) || null;

                    hw.temp = Math.round(currentWeather.main.temp);
                    if (typeof weatherAPI !== 'undefined' && weather) {
                        hw.iconUrl = weatherAPI.getWeatherIcon(weather.id, weather.icon);
                        hw.description = weather.description;
                    }

                    if (currentWeather.wind) {
                        const speedMs = currentWeather.wind.speed || 0;
                        const dirDeg = currentWeather.wind.deg;

                        hw.windSpeed = typeof weatherAPI !== 'undefined'
                            ? weatherAPI.msToKmh(speedMs)
                            : Math.round(speedMs * 3.6);

                        hw.windDir = (typeof weatherAPI !== 'undefined' && typeof weatherAPI.degreesToCompass === 'function' && typeof dirDeg === 'number')
                            ? weatherAPI.degreesToCompass(dirDeg)
                            : (hw.windDir || 'N/A');
                    }
                }
            } catch (e) {
                console.error('Error syncing hourly carousel with current weather:', e);
            }
        }

        // Build slides from data
        hourlyForecastData.forEach((forecast, index) => {
            const card = document.createElement('div');
            card.className = 'hourly-card';

            const timeEl = document.createElement('div');
            timeEl.className = 'hourly-time';
            
            // Format time string - Military 24-hour format (05:00, 06:00, ..., 23:00, 00:00)
            // Priority: use hour property, then timeString, then fallback
            if (forecast.hour !== undefined) {
                // Use hour directly for military time format
                timeEl.textContent = `${forecast.hour.toString().padStart(2, '0')}:00`;
            } else if (forecast.timeString) {
                // Parse timeString and convert to military format
                const timeMatch = forecast.timeString.match(/(\d{1,2}):(\d{2})/);
                if (timeMatch) {
                    let hours = parseInt(timeMatch[1]);
                    const minutes = timeMatch[2];
                    // Display in 24-hour military format (e.g., 05:00, 13:00, 23:00)
                    timeEl.textContent = `${hours.toString().padStart(2, '0')}:${minutes}`;
                } else {
                    timeEl.textContent = forecast.timeString;
                }
            } else {
                timeEl.textContent = 'N/A';
            }

            const iconWrap = document.createElement('div');
            iconWrap.className = 'hourly-icon';
            const img = document.createElement('img');
            img.alt = forecast.description || `Forecast icon`;
            img.src = forecast.iconUrl || 'resources/icon/grid_2/cloudy.gif';
            img.onerror = function() {
                this.src = 'resources/icon/grid_2/cloudy.gif';
            };
            iconWrap.appendChild(img);

            const tempEl = document.createElement('div');
            tempEl.className = 'hourly-temp';
            tempEl.textContent = `${forecast.temp || 24} °C`;

            const metaEl = document.createElement('div');
            metaEl.className = 'hourly-meta';
            metaEl.textContent = `${forecast.windSpeed || 2}km/h ${forecast.windDir || 'WS'}`;

            const infoEl = document.createElement('div');
            infoEl.className = 'hourly-info';
            const humidityValue = typeof forecast.humidity === 'number' ? `${forecast.humidity}%` : '--%';
            infoEl.textContent = `Humidity ${humidityValue}`;
            
            card.appendChild(timeEl);
            card.appendChild(iconWrap);
            card.appendChild(tempEl);
            card.appendChild(metaEl);
            card.appendChild(infoEl);

            track.appendChild(card);
        });
    }

    // Pagination/dots
    function buildDots() {
        dotsContainer.innerHTML = '';
        const perView = slidesPerView();
        const pages = Math.ceil(totalSlides / perView);
        for (let p = 0; p < pages; p++) {
            const btn = document.createElement('button');
            btn.setAttribute('aria-label', `Page ${p+1}`);
            btn.addEventListener('click', () => scrollToPage(p));
            if (p === 0) btn.classList.add('active');
            dotsContainer.appendChild(btn);
        }
    }

    function scrollToPage(pageIndex) {
        const perView = slidesPerView();
        const card = track.querySelector('.hourly-card');
        if (!card) return;
        const gap = parseFloat(getComputedStyle(track).gap) || 18;
        const cardWidth = card.getBoundingClientRect().width;
        const offset = (cardWidth + gap) * perView * pageIndex;
        track.scrollTo({ left: offset, behavior: 'smooth' });
        // update dots
        [...dotsContainer.children].forEach((b,i)=> b.classList.toggle('active', i===pageIndex));
    }

    function nextPage() {
        const perView = slidesPerView();
        const pages = Math.ceil(totalSlides / perView);
        if (!pages) return;

        const activeIndex = [...dotsContainer.children].findIndex(b=>b.classList.contains('active'));
        // If nothing is active yet, start from 0
        const current = activeIndex === -1 ? 0 : activeIndex;
        // Wrap around so when we reach the end we go back to the first page
        const next = (current + 1) % pages;
        scrollToPage(next);
    }

    function prevPage() {
        const perView = slidesPerView();
        const pages = Math.ceil(totalSlides / perView);
        if (!pages) return;

        const activeIndex = [...dotsContainer.children].findIndex(b=>b.classList.contains('active'));
        const current = activeIndex === -1 ? 0 : activeIndex;
        // Wrap backwards so going left from the first page jumps to the last
        const prev = (current - 1 + pages) % pages;
        scrollToPage(prev);
    }

    // Rebuild on resize to adapt pages
    let resizeTimer;
    function handleResize(){
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(()=>{
            buildDots();
            scrollToPage(0);
        },120);
    }

    // Initialize
    buildSlides(null, null);
    buildDots();

    // Autoplay: advance every 5s, pause on hover/focus
    let autoplayMs = 5000;
    let autoplayTimer = null;
    function startAutoplay(){
        if (autoplayTimer) clearInterval(autoplayTimer);
        autoplayTimer = setInterval(nextPage, autoplayMs);
    }
    function stopAutoplay(){ if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; } }

    const wrapper = document.querySelector('.hourly-track-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopAutoplay);
        wrapper.addEventListener('mouseleave', startAutoplay);
        wrapper.addEventListener('focusin', stopAutoplay);
        wrapper.addEventListener('focusout', startAutoplay);
    }

    // Keyboard navigation (left/right) when track is focused
    track.addEventListener('keydown', (e)=>{
        if (e.key === 'ArrowRight') { e.preventDefault(); nextPage(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); prevPage(); }
    });

    window.addEventListener('resize', handleResize);
    nextBtn && nextBtn.addEventListener('click', nextPage);
    prevBtn && prevBtn.addEventListener('click', prevPage);

    // Start autoplay
    startAutoplay();

    // Update active dot on manual scroll (basic)
    let scrollDebounce;
    track.addEventListener('scroll', ()=>{
        clearTimeout(scrollDebounce);
        scrollDebounce = setTimeout(()=>{
            const perView = slidesPerView();
            const children = track.querySelectorAll('.hourly-card');
            if (!children.length) return;
            const gap = parseFloat(getComputedStyle(track).gap) || 18;
            const cardWidth = children[0].getBoundingClientRect().width;
            const page = Math.round(track.scrollLeft / ((cardWidth + gap) * perView));
            const clamped = Math.min(Math.max(0, page), Math.ceil(totalSlides/perView)-1);
            [...dotsContainer.children].forEach((b,i)=> b.classList.toggle('active', i===clamped));
        },80);
    });

    // Export function to update carousel with forecast and current weather data.
    // Passing currentWeather ensures the tile for the current hour matches Grid 1.
    window.updateHourlyCarousel = function(forecastData, currentWeather) {
        buildSlides(forecastData, currentWeather);
        buildDots();
        scrollToPage(0);
    };
});
