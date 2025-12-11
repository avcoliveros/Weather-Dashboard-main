# Loading Screen Component

This is a universal loading screen component that can be included in any PHP file throughout the project.

## Features

- ✅ **Universal Component** - Works on all pages (Weather, Gas, Kilowatts)
- ✅ **Customizable Messages** - Set custom title and subtitle for each page
- ✅ **Automatic Navigation Detection** - Shows loading screen when clicking navigation links
- ✅ **Smart Integration** - Works seamlessly with weather-update.js on the weather page
- ✅ **Smooth Animations** - Fade in/out transitions

## Usage

### Basic Usage

```php
<?php include 'components/loading/loading-screen.php'; ?>
```

### With Custom Messages

```php
<?php 
$loading_title = 'Loading Gas Data...';
$loading_subtitle = 'Fetching gas consumption and monitoring data';
include 'components/loading/loading-screen.php'; 
?>
```

### Example: Weather Page

```php
<?php 
$loading_title = 'Loading Weather Data...';
$loading_subtitle = 'Fetching current conditions for Santo Niño, San Pablo City';
include 'components/loading/loading-screen.php'; 
?>
```

### Example: Gas Page

```php
<?php 
$loading_title = 'Loading Gas Data...';
$loading_subtitle = 'Fetching gas consumption and monitoring data';
include 'components/loading/loading-screen.php'; 
?>
```

## How It Works

1. **Page Load**: The loading screen appears automatically when a page starts loading
2. **Navigation**: When clicking navigation links, the loading screen shows immediately
3. **Page Ready**: The loading screen hides when the page is fully loaded
4. **Weather Page**: On the weather page, it integrates with `weather-update.js` to show loading while fetching weather data

## JavaScript Integration

The loading screen works with `assets/js/page-loader.js` which:
- Detects navigation clicks and shows loading screen
- Hides loading screen when page is ready
- Integrates with weather-update.js on the weather page

## Styling

The loading screen uses CSS classes defined in `assets/css/styles.css`:
- `.loading-screen` - Main container
- `.loading-content` - Content wrapper
- `.loading-spinner` - Animated spinner
- `.loading-text` - Main title text
- `.loading-subtext` - Subtitle text

## Customization

To customize the loading screen appearance, edit the CSS in `assets/css/styles.css` starting at line 16.

