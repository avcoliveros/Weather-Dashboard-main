Project Fonts
===============

## Current Implementation

The dashboard now uses **system fonts** for better performance and compatibility. The font stack is:

```
'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
```

This means:
- If the user has Inter installed, it will use that
- Otherwise, it falls back to Segoe UI (Windows), Tahoma, Geneva, or Verdana
- No font files need to be downloaded or hosted

## Configuration

The font configuration is in `assets/fonts/fonts.css`:

```css
:root {
  --ui-font: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  font-family: var(--ui-font, 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif);
}
```

## Customization

To use a different font:

1. **Change the font stack** - Edit `assets/fonts/fonts.css` and update the `--ui-font` variable
2. **Use Google Fonts CDN** - Add a `<link>` tag in `index.php` and reference it in the font stack
3. **Self-host fonts** - If you want to host font files:
   - Place WOFF2/WOFF files in this folder
   - Update `fonts.css` with `@font-face` declarations
   - Reference the font family in the `--ui-font` variable

## Benefits of System Fonts

- ✅ **Faster loading** - No font files to download
- ✅ **Better performance** - No font rendering delays
- ✅ **Consistent appearance** - Uses fonts users are familiar with
- ✅ **Smaller bundle size** - No font files in the project

## License

System fonts (Segoe UI, Tahoma, Geneva, Verdana) are included with operating systems and can be used freely. If you add custom fonts, ensure they are properly licensed for web embedding.
