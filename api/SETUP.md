# API Backend Setup Guide

## ✅ Security Implementation Complete

The API key has been moved from client-side JavaScript to a secure server-side backend proxy.

## Quick Setup

1. **Configure API Key**
   - The API key is already configured in `api/config.php`
   - If you need to change it, edit `api/config.php` and update `OPENWEATHER_API_KEY`

2. **Verify Setup**
   - Open your browser and navigate to: `http://localhost/Weather-Dashboard-main/`
   - The weather dashboard should load and display data
   - Check browser console (F12) for any errors

3. **Test API Endpoint**
   ```bash
   # Test current weather endpoint
   curl "http://localhost/Weather-Dashboard-main/api/weather.php?type=current&lat=14.0527&lon=121.3630"
   ```

## Security Features

✅ **API Key Protection**
- API key stored in `api/config.php` (server-side only)
- File is in `.gitignore` to prevent committing to version control
- Never exposed to client-side code

✅ **Security Headers**
- `.htaccess` prevents direct access to `config.php`
- CORS headers configured
- Error handling prevents information leakage

✅ **Error Handling**
- Proper HTTP status codes
- User-friendly error messages
- No sensitive information in error responses

## File Structure

```
api/
├── weather.php          # Backend proxy endpoint
├── config.php           # Server-side config (contains API key) - GITIGNORED
├── config.example.php    # Example template
├── .htaccess            # Security settings
├── README.md            # API documentation
└── SETUP.md             # This file
```

## Migration Notes

**Before:**
- API key was in `assets/js/config.js` (exposed to clients)
- Direct calls to OpenWeatherMap API

**After:**
- API key in `api/config.php` (server-side only)
- All API calls go through backend proxy
- Client-side code calls `api/weather.php` instead

## Troubleshooting

### API Not Working
1. Check that `api/config.php` exists and has a valid API key
2. Verify PHP is enabled on your server
3. Check browser console for error messages
4. Test the API endpoint directly in browser

### 500 Error
- Check `api/config.php` has a valid API key
- Verify OpenWeatherMap API key is active
- Check PHP error logs

### 404 Error
- Verify `api/weather.php` file exists
- Check file permissions
- Verify web server can access the file

## Next Steps

For production deployment:
1. Use environment variables instead of hardcoded API key
2. Enable rate limiting in `api/config.php`
3. Add caching for better performance
4. Restrict CORS to your domain only
5. Set up monitoring and logging

