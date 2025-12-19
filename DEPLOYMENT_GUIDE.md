# FileZilla Deployment Guide for CastUpAi Dashboard

## ✅ Build Complete!

Your Next.js app has been successfully converted to static HTML files and is ready for FileZilla deployment.

## 📁 Deployment Folder

**Upload this folder:** `d:\CastUpAi\dashboard_castupai\out`

This folder contains:
- All HTML pages (index.html, login.html, etc.)
- JavaScript bundles in `_next` folder
- Static assets (SVG files)
- 404 error page

## 🚀 FileZilla Deployment Steps

### Step 1: Connect to Your Server
1. Open FileZilla
2. Enter your server credentials:
   - Host: `ftp.yourserver.com` (or your server IP)
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: Usually `21` for FTP or `22` for SFTP

### Step 2: Navigate to Web Root
Navigate to your website's root directory (usually one of these):
- `/public_html`
- `/www`
- `/htdocs`
- `/html`

### Step 3: Upload Files
1. On your local computer (left panel), navigate to:
   ```
   d:\CastUpAi\dashboard_castupai\out
   ```

2. Select ALL files and folders inside the `out` folder:
   - All `.html` files
   - `_next` folder
   - All `.svg` files
   - All `.txt` files
   - **`.htaccess` file** (IMPORTANT! This fixes 404 errors on refresh)
   - `_redirects` file
   - `vercel.json` file

3. **IMPORTANT:** Make sure to show hidden files in FileZilla:
   - Go to **Server** → **Force showing hidden files**
   - This ensures `.htaccess` is visible and uploaded

4. Drag and drop them to the server's root directory (right panel)

### Step 4: Wait for Upload
- The upload may take 5-15 minutes depending on your internet speed
- FileZilla will show progress at the bottom

### Step 5: Verify Deployment
Once upload is complete, visit your website:
```
https://yourdomain.com
```

## 📝 Important Notes

### ⚠️ Limitations of Static Export

Since you chose static export, these features will NOT work:
1. ❌ Server-side rendering (SSR)
2. ❌ API routes
3. ❌ Dynamic routing with parameters
4. ❌ Server-side Firebase authentication
5. ❌ Real-time database updates

### ✅ What WILL Work

1. ✅ All pages (Dashboard, Login, Risk Assessment, etc.)
2. ✅ Client-side routing (navigation between pages)
3. ✅ Firebase client-side authentication (Google Sign-In)
4. ✅ All UI interactions and animations
5. ✅ Form submissions (client-side only)
6. ✅ Static content and styling

## 🔧 .htaccess Configuration (Optional)

If your server uses Apache, create a `.htaccess` file in the root directory with this content:

```apache
# Enable rewrite engine
RewriteEngine On

# Redirect all requests to index.html for client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

## 🔄 Updating Your Site

When you make changes:

1. Run the build command:
   ```bash
   npm run build
   ```

2. The `out` folder will be regenerated

3. Upload the new files via FileZilla (overwrite existing files)

## 🆘 Troubleshooting

### Problem: Pages show 404 errors
**Solution:** Make sure you uploaded the `.htaccess` file (if using Apache)

### Problem: Images not loading
**Solution:** Check that the `_next` folder was uploaded completely

### Problem: Blank white page
**Solution:** 
1. Check browser console for errors (F12)
2. Ensure all files were uploaded
3. Clear browser cache

### Problem: Firebase not working
**Solution:** 
1. Check Firebase configuration in `src/lib/firebase.ts`
2. Ensure your domain is added to Firebase authorized domains
3. Go to Firebase Console → Authentication → Settings → Authorized domains

## 📊 File Structure in `out` Folder

```
out/
├── _next/                  # JavaScript bundles and assets
│   ├── static/
│   └── ...
├── index.html              # Home page
├── login.html              # Login page
├── signup.html             # Signup page
├── ai-compliance.html      # AI Compliance page
├── audit-readiness.html    # Audit Readiness page
├── collaboration.html      # Collaboration page
├── integrations.html       # Integrations page
├── profile.html            # Profile page
├── risk-assessment.html    # Risk Assessment page
├── settings.html           # Settings page
├── 404.html                # Error page
└── *.svg                   # Icon files
```

## ✨ Success!

Your CastUpAi Dashboard is now ready for deployment via FileZilla!

**Next Steps:**
1. Connect FileZilla to your server
2. Upload all files from the `out` folder
3. Visit your website
4. Test all functionality

Good luck with your deployment! 🚀
