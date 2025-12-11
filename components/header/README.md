# Header Component

This is a universal header component that can be included in any PHP file throughout the project.

## Features

- ✅ **Automatic Active Link Detection** - Highlights the current page in navigation
- ✅ **Smart Path Detection** - Automatically calculates correct paths for assets and links
- ✅ **Logo Link** - Logo links back to home page (index.php)
- ✅ **Accessible** - Proper ARIA labels and semantic HTML

## Usage

### From Root Directory

If your PHP file is in the root directory (same level as `index.php`):

```php
<?php include 'components/header/header.php'; ?>
```

### From Subdirectory

If your PHP file is in a subdirectory:

```php
<?php include '../components/header/header.php'; ?>
```

## Example

```php
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Page</title>
    <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
    <?php include 'components/header/header.php'; ?>
    
    <main>
        <!-- Your page content here -->
    </main>
</body>
</html>
```

## Navigation Links

The header automatically creates navigation links for:
- **Weather** → `index.php`
- **Waste** → `waste.php`
- **Kilowatts** → `kilowatts.php`

The active link will be automatically highlighted based on the current page.

## Customization

To add or modify navigation links, edit `components/header/header.php` and update the navigation section.

## Path Detection

The header component automatically detects:
- Current page name (for active link highlighting)
- Base path (for correct asset and link paths)
- Works from root or any subdirectory

