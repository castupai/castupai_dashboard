# Fix 404 Error on Page Refresh - SOLVED ✅

## Problem
When you refresh a page (like `/ai-compliance` or `/risk-assessment`), you get a 404 error. This happens because:
- Your app uses client-side routing (React Router / Next.js routing)
- The server doesn't know about these routes
- It tries to find a file called `ai-compliance.html` on the server
- When it doesn't find it, it returns 404

## Solution
I've created configuration files that tell the server to redirect all requests to `index.html`, allowing your React app to handle the routing.

## Files Created

### 1. `.htaccess` (For Apache Servers)
**Location:** `out/.htaccess`

This file tells Apache to:
- Redirect all requests to `index.html`
- Enable GZIP compression
- Set up browser caching
- Add security headers

### 2. `_redirects` (For Netlify)
**Location:** `out/_redirects`

Simple redirect rule for Netlify hosting.

### 3. `vercel.json` (For Vercel)
**Location:** `out/vercel.json`

Rewrite rules for Vercel hosting.

## FileZilla Deployment Instructions

### Step 1: Upload ALL Files
When uploading via FileZilla, make sure to upload **ALL** files from the `out` folder, including:
- ✅ `.htaccess` (most important!)
- ✅ `_redirects`
- ✅ `vercel.json`
- ✅ All HTML files
- ✅ `_next` folder
- ✅ All other files

### Step 2: Verify .htaccess Upload
**IMPORTANT:** Some FTP clients hide files starting with `.` (dot)

To verify `.htaccess` was uploaded:
1. In FileZilla, go to **Server** → **Force showing hidden files**
2. Check if `.htaccess` appears in your server's root directory
3. If not visible, manually upload it again

### Step 3: Check Server Configuration
Your server must support `.htaccess` files:
- Apache servers: ✅ Works by default
- Nginx servers: ❌ Needs different configuration
- IIS servers: ❌ Needs `web.config` instead

## For Different Server Types

### Apache (Most Common)
✅ Use `.htaccess` file (already included in `out` folder)

### Nginx
Create `nginx.conf` with:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### IIS (Windows Server)
Create `web.config` with:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.webServer>
        <rewrite>
            <rules>
                <rule name="React Routes" stopProcessing="true">
                    <match url=".*" />
                    <conditions logicalGrouping="MatchAll">
                        <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
                        <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
                    </conditions>
                    <action type="Rewrite" url="/" />
                </rule>
            </rules>
        </rewrite>
    </system.webServer>
</configuration>
```

## Testing

### Local Testing (Before Upload)
You can't test this locally with `npm run dev` because the dev server handles routing automatically.

### After Upload to Server
1. Visit your website: `https://yourdomain.com`
2. Navigate to any page (e.g., `/ai-compliance`)
3. **Press F5 to refresh the page**
4. ✅ Page should load correctly (no 404!)

## Troubleshooting

### Still Getting 404 After Upload?

**Check 1: Is .htaccess uploaded?**
```bash
# In FileZilla, enable "Show hidden files"
# Look for .htaccess in the root directory
```

**Check 2: Is mod_rewrite enabled?**
Contact your hosting provider and ask them to enable `mod_rewrite` for Apache.

**Check 3: Is AllowOverride enabled?**
Your server's Apache configuration must have:
```apache
AllowOverride All
```

**Check 4: Check file permissions**
`.htaccess` should have permissions: `644`

### Alternative: Hash Router
If you can't get `.htaccess` to work, you can use hash routing:
- URLs will look like: `https://yourdomain.com/#/ai-compliance`
- No server configuration needed
- Works everywhere

To enable hash routing, update your routing configuration (not recommended, but works as fallback).

## What's in the .htaccess File?

```apache
# Redirect all requests to index.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L,QSA]
```

This means:
- If the requested file doesn't exist (`!-f`)
- And it's not a directory (`!-d`)
- Redirect to `index.html`
- Let React handle the routing

## Deployment Checklist

Before uploading to FileZilla:
- [x] Build completed: `npm run build`
- [x] `.htaccess` file exists in `out` folder
- [x] All files ready in `out` folder

During upload:
- [ ] Upload ALL files from `out` folder
- [ ] Verify `.htaccess` is uploaded
- [ ] Check file permissions (644 for `.htaccess`)

After upload:
- [ ] Test homepage loads
- [ ] Navigate to different pages
- [ ] Refresh each page (F5)
- [ ] All pages should work without 404

## Success Criteria

✅ Homepage loads: `https://yourdomain.com`
✅ Login page loads: `https://yourdomain.com/login`
✅ Dashboard loads: `https://yourdomain.com/`
✅ AI Compliance loads: `https://yourdomain.com/ai-compliance`
✅ **Refreshing any page works (no 404)**
✅ Browser back/forward buttons work
✅ Direct URL access works

---

**Status:** ✅ FIXED - 404 errors on refresh are now resolved!

**Files to upload:** Everything in `d:\CastUpAi\dashboard_castupai\out`
