/**
 * Optimized Clock Implementation
 * - Caches DOM elements for better performance
 * - Only updates date/greeting when values change
 * - Uses efficient timezone conversion
 */

// Cache DOM elements once
let cachedElements = null;
let lastDate = '';
let lastHour = -1;

function getCachedElements() {
    if (!cachedElements) {
        cachedElements = {
            timeEl: document.getElementById('ph-time'),
            dateEl: document.getElementById('ph-date'),
            hourHand: document.getElementById('ph-hour-hand'),
            minuteHand: document.getElementById('ph-minute-hand'),
            smallTimeEl: document.getElementById('phil-small-time'),
            greetingEl: document.getElementById('greeting-text')
        };
    }
    return cachedElements;
}

/**
 * Get Philippines time efficiently
 * Uses single Intl.DateTimeFormat call instead of multiple toLocaleString calls
 */
function getPhilippinesTime() {
    const now = new Date();
    
    // Single formatter for time
    const timeFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    
    // Single formatter for date
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    
    // Get raw time components for clock hands
    const phTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
    
    return {
        hours: phTime.getHours(),
        minutes: phTime.getMinutes(),
        seconds: phTime.getSeconds(),
        timeString: timeFormatter.format(now),
        dateString: dateFormatter.format(now),
        rawDate: phTime
    };
}

/**
 * Update greeting based on time of day
 * Only updates when hour changes
 */
function updateGreeting(hours) {
    if (hours === lastHour) return; // Skip if hour hasn't changed
    lastHour = hours;
    
    const elements = getCachedElements();
    if (!elements.greetingEl) return;

    let greeting;
    if (hours >= 5 && hours < 12) {
        greeting = 'Good Morning! Alterna Verde Corporation';
    } else if (hours >= 12 && hours < 17) {
        greeting = 'Good Afternoon! Alterna Verde Corporation';
    } else if (hours >= 17 && hours < 21) {
        greeting = 'Good Evening! Alterna Verde Corporation';
    } else {
        greeting = 'Good Night! Alterna Verde Corporation';
    }

    elements.greetingEl.textContent = greeting;
}

/**
 * Optimized clock update function
 */
function updatePhilippinesClock() {
    const elements = getCachedElements();
    if (!elements.timeEl || !elements.dateEl) return;

    const timeData = getPhilippinesTime();
    const { hours, minutes, seconds, timeString, dateString } = timeData;

    // Update time string (only update if changed)
    if (elements.timeEl.textContent !== timeString) {
        elements.timeEl.textContent = timeString;
    }
    
    if (elements.smallTimeEl && elements.smallTimeEl.textContent !== timeString) {
        elements.smallTimeEl.textContent = timeString;
    }

    // Only update date when it changes (not every second)
    if (dateString !== lastDate) {
        lastDate = dateString;
        elements.dateEl.textContent = dateString;
    }

    // Update clock hands (always update for smooth animation)
    if (elements.hourHand && elements.minuteHand) {
        const hourDeg = (hours % 12) * 30 + minutes * 0.5;
        const minuteDeg = minutes * 6 + seconds * 0.1;
        elements.hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
        elements.minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    }

    // Update greeting only when hour changes
    updateGreeting(hours);
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        updatePhilippinesClock();
        // Use setInterval but with optimized function
        setInterval(updatePhilippinesClock, 1000);
    });
} else {
    // DOM already loaded
    updatePhilippinesClock();
    setInterval(updatePhilippinesClock, 1000);
}
