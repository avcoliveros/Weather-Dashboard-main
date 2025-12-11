<?php
/**
 * Universal Loading Screen Component
 * 
 * This loading screen can be included in any PHP file.
 * It shows a loading animation while the page is loading.
 * 
 * Usage:
 *   <?php 
 *   $loading_title = 'Loading Page...'; // Optional: custom title
 *   $loading_subtitle = 'Please wait...'; // Optional: custom subtitle
 *   include 'components/loading/loading-screen.php'; 
 *   ?>
 */

// Default loading messages
$loading_title = isset($loading_title) ? $loading_title : 'Loading...';
$loading_subtitle = isset($loading_subtitle) ? $loading_subtitle : 'Please wait while we load the page';
?>
<!-- Loading Screen -->
<div class="loading-screen" id="loading-screen">
    <div class="loading-content">
        <div class="loading-spinner"></div>
        <div class="loading-text"><?php echo htmlspecialchars($loading_title); ?></div>
        <div class="loading-subtext"><?php echo htmlspecialchars($loading_subtitle); ?></div>
    </div>
</div>

