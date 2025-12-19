# Firebase Google Sign-In Setup Guide

## ✅ Your Firebase Configuration is Correct!

Your `firebase.ts` file is properly configured with your Firebase credentials.

## 🔧 Enable Google Sign-In in Firebase Console

To make Google Sign-In work, you need to enable it in Firebase Console:

### Step 1: Go to Firebase Console
1. Visit: https://console.firebase.google.com/
2. Select your project: **castupai**

### Step 2: Enable Google Authentication
1. Click on **Authentication** in the left sidebar
2. Click on **Sign-in method** tab
3. Find **Google** in the list of providers
4. Click on **Google**
5. Toggle the **Enable** switch to ON
6. Enter your **Project support email** (your email address)
7. Click **Save**

### Step 3: Add Authorized Domains
1. Still in **Authentication** → **Settings** tab
2. Scroll down to **Authorized domains**
3. Add your domains:
   - `localhost` (for local development)
   - Your production domain (e.g., `yourdomain.com`)
   - Click **Add domain** for each

### Step 4: Test Google Sign-In
1. Run your app: `npm run dev`
2. Go to: `http://localhost:3001/login`
3. Click **Sign in with Google**
4. Select your Google account
5. You should be redirected to the dashboard

## 🐛 Troubleshooting

### Error: "This app is not authorized to use Firebase Authentication"
**Solution:** 
- Make sure you enabled Google provider in Firebase Console
- Check that your domain is in the authorized domains list

### Error: "Popup blocked"
**Solution:**
- Allow popups for your site in browser settings
- Or use redirect method instead of popup

### Error: "Invalid API key"
**Solution:**
- Double-check your Firebase config in `src/lib/firebase.ts`
- Make sure the API key matches your Firebase project

### Error: "auth/operation-not-allowed"
**Solution:**
- Google Sign-In is not enabled in Firebase Console
- Follow Step 2 above to enable it

## 📝 Alternative: Use Redirect Instead of Popup

If popups are being blocked, you can use redirect method:

### Update Login Page

Replace `signInWithPopup` with `signInWithRedirect`:

```typescript
import { signInWithRedirect, GoogleAuthProvider, getRedirectResult } from 'firebase/auth';

// In your component
useEffect(() => {
  // Check for redirect result
  getRedirectResult(auth)
    .then((result) => {
      if (result) {
        router.push('/');
      }
    })
    .catch((error) => {
      console.error('Redirect error:', error);
    });
}, []);

const handleGoogleSignIn = async () => {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithRedirect(auth, provider);
  } catch (err) {
    console.error('Sign-in error:', err);
  }
};
```

## ✅ Verification Checklist

Before testing, make sure:
- [ ] Firebase project is created
- [ ] Google Sign-In is enabled in Firebase Console
- [ ] Support email is added
- [ ] Authorized domains include `localhost` and your domain
- [ ] Firebase config in `src/lib/firebase.ts` is correct
- [ ] Browser allows popups from your site

## 🔐 Security Best Practices

1. **Never commit API keys to public repositories**
   - Use environment variables for production
   - Add `.env` to `.gitignore`

2. **Set up Firebase App Check** (optional but recommended)
   - Protects your app from abuse
   - Go to Firebase Console → App Check

3. **Configure OAuth consent screen**
   - Go to Google Cloud Console
   - Configure OAuth consent screen with your app details

## 📞 Need Help?

If Google Sign-In still doesn't work:

1. **Check browser console** (F12) for error messages
2. **Check Firebase Console** → Authentication → Users
   - See if any sign-in attempts are logged
3. **Verify your Firebase project settings**
   - Make sure you're using the correct project

## 🎯 Expected Behavior

When Google Sign-In works correctly:
1. User clicks "Sign in with Google"
2. Google popup appears
3. User selects Google account
4. Popup closes
5. User is redirected to dashboard (`/`)
6. User info is logged in console

---

**Your Firebase Configuration:**
- Project ID: `castupai`
- Auth Domain: `castupai.firebaseapp.com`
- API Key: `AIzaSyABy-wYmVj3FKVgkomN2cIOuU2InpEX-ek`

**Next Step:** Enable Google Sign-In in Firebase Console!
