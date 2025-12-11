<?php
/**
 * Universal Header Component
 * 
 * This header can be included in any PHP file.
 * It automatically detects the current page and highlights the active navigation link.
 * 
 * Usage from root directory:
 *   <?php include 'components/header/header.php'; ?>
 * 
 * Usage from subdirectory:
 *   <?php include '../components/header/header.php'; ?>
 */

// Get the current page name (e.g., 'index', 'gas', 'kilowatts')
$current_page = basename($_SERVER['PHP_SELF'], '.php');

// Determine base path for assets
// Simple approach: assets are always relative to the project root
// where index.php, resources/, and assets/ folders are located
$script_name = $_SERVER['SCRIPT_NAME'];
$script_dir = dirname($script_name);

// Get the directory path without leading slash
$dir_path = trim($script_dir, '/');

// For files in the project root (where index.php is), base_path is empty
// The project root is the directory containing index.php, resources/, assets/
// If script is at /Weather-Dashboard-main/index.php, the project root is /Weather-Dashboard-main/
// So base_path should be empty (relative to current script location)
// If script is in a subdirectory like /Weather-Dashboard-main/pages/page.php,
// we need to go up one level, so base_path would be '../'

// Use absolute path from document root for reliability
// If script is at /Weather-Dashboard-main/index.php, use /Weather-Dashboard-main/
// If script is at /index.php, use /
if (empty($dir_path) || $dir_path === '.' || $dir_path === '') {
    $base_path_assets = '/';
} else {
    $base_path_assets = '/' . $dir_path . '/';
}

// Function to check if a link is active
function isActive($page_name, $current_page) {
    return $page_name === $current_page ? 'active' : '';
}

// Function to get the correct path for navigation links
function navLink($page_name, $base_path) {
    if ($page_name === 'index') {
        return $base_path . 'index.php';
    }
    return $base_path . $page_name . '.php';
}
?>
<header class="header">
    <div class="logo-container">
        <div class="logo-graphic">
            <a href="<?php echo $base_path_assets; ?>index.php" aria-label="Alterna Verde Home">
                <img src="<?php echo $base_path_assets; ?>resources/icon/logo.png" alt="Alterna Verde Logo">
            </a>
        </div>
    </div>
    <nav class="header-nav" aria-label="Primary navigation">
        <a class="nav-link <?php echo isActive('index', $current_page); ?>" href="<?php echo navLink('index', $base_path_assets); ?>">Weather</a>
        <a class="nav-link <?php echo isActive('gas', $current_page); ?>" href="<?php echo navLink('gas', $base_path_assets); ?>">Gas</a>
        <a class="nav-link <?php echo isActive('kilowatts', $current_page); ?>" href="<?php echo navLink('kilowatts', $base_path_assets); ?>">Electric Nose</a>
    </nav>
</header>

