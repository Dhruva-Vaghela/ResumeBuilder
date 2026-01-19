# Fix Supabase Authentication Issue

## Problem
Authentication is failing because Supabase redirect URLs are configured for `localhost:3000` but the app is running on `localhost:3001`.

## Solution

### 1. Update Supabase Authentication Settings

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/jiaajvvvdlpkulmbwauc)
2. Navigate to **Authentication** → **Settings**
3. In the **Site URL** section, set:
   ```
   http://localhost:3001
   ```

4. In the **Redirect URLs** section, add these URLs:
   ```
   http://localhost:3001/api/auth/callback
   http://localhost:3001/**
   http://localhost:3000/api/auth/callback
   http://localhost:3000/**
   ```
   (Keep both ports for flexibility)

5. Click **Save**

### 2. Test Authentication

1. Visit: http://localhost:3001/auth-debug
2. Try logging in with your email
3. Check the console logs for any errors
4. Verify the redirect URL in the magic link email

### 3. Test Settings Page

1. After successful login, visit: http://localhost:3001/dashboard/settings
2. The page should now load with input fields
3. Check browser console for any profile loading errors

## Debug Steps

If authentication still fails:

1. **Check the magic link URL** in your email - it should point to `localhost:3001`
2. **Check browser console** for any errors
3. **Visit the auth debug page**: http://localhost:3001/auth-debug
4. **Check Supabase logs** in the dashboard under Logs → Auth

## Expected Flow

1. User enters email on login page
2. Supabase sends magic link to email
3. User clicks magic link → redirects to `/api/auth/callback`
4. Callback exchanges code for session → redirects to `/dashboard`
5. User is now authenticated and can access settings

## Common Issues

- **"Invalid redirect URL"**: Add the URL to Supabase redirect URLs
- **"Link expired"**: Magic links expire after 1 hour
- **"Link already used"**: Each magic link can only be used once
- **Network error**: Check if Supabase is accessible

## Test Commands

```bash
# Test if app is running on correct port
curl http://localhost:3001/api/health

# Test auth callback endpoint
curl http://localhost:3001/api/auth/callback
```