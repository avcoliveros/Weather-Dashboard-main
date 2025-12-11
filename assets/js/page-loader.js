/**
 * Universal Page Loader
 * Shows loading screen when navigating between pages
 * Works with weather-update.js on the weather page
 */

(function() {
    'use strict';

    // Check if we're on the weather page (has weather-update.js)
    const isWeatherPage = typeof fetchAndUpdateWeather !== 'undefined' || 
                          document.querySelector('.dashboard-grid') !== null;

    // Show loading screen when page starts loading
    function showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
            loadingScreen.style.display = 'flex';
            loadingScreen.style.opacity = '1';
            loadingScreen.style.visibility = 'visible';
        }
    }

    // Hide loading screen when page is fully loaded
    function hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            // Remove from DOM after animation completes
            setTimeout(() => {
                if (loadingScreen.classList.contains('hidden')) {
                    loadingScreen.style.display = 'none';
                }
            }, 500);
        }
    }

    // Show loading screen when clicking navigation links
    function setupNavigationLoading() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Only show loading for links that navigate to different pages
                const href = this.getAttribute('href');
                if (!href || href.startsWith('#')) return;
                
                const currentPage = window.location.pathname.split('/').pop() || 'index.php';
                const targetPage = href.split('/').pop() || 'index.php';
                
                // If navigating to a different page, show loading immediately
                if (targetPage !== currentPage) {
                    showLoadingScreen();
                }
            });
        });
    }

    // Initialize based on page type
    if (isWeatherPage) {
        // On weather page, let weather-update.js handle initial loading
        // We only handle navigation between pages
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                setupNavigationLoading();
            });
        } else {
            setupNavigationLoading();
        }
    } else {
        // On other pages (gas, kilowatts), handle all loading
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                // Show loading screen immediately
                showLoadingScreen();
                
                // Setup navigation loading
                setupNavigationLoading();
                
                // Hide loading screen when page is fully loaded
                window.addEventListener('load', function() {
                    // Small delay to ensure smooth transition
                    setTimeout(hideLoadingScreen, 300);
                });
            });
        } else {
            // DOM already loaded
            showLoadingScreen();
            setupNavigationLoading();
            window.addEventListener('load', function() {
                setTimeout(hideLoadingScreen, 300);
            });
        }

        // Also hide loading screen if page is already fully loaded
        if (document.readyState === 'complete') {
            setTimeout(hideLoadingScreen, 300);
        }
    }
})();

