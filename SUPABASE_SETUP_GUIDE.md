# Supabase Authentication Setup Guide

## Step 1: Database Setup

### 1.1 Access Supabase SQL Editor
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project: `jiaajvvvdlpkulmbwauc`
3. Navigate to **SQL Editor** in the left sidebar

### 1.2 Run Database Setup Script
1. Copy the entire contents of `scripts/setup-supabase.sql`
2. Paste it into the SQL Editor
3. Click **Run** button
4. You should see: "Database setup completed successfully!"

## Step 2: Configure Authentication

### 2.1 Basic Auth Settings
1. Go to **Authentication** → **Settings** in Supabase dashboard
2. Configure the following:

**Site URL:**
```
http://localhost:3002
```

**Redirect URLs:**
```
http://localhost:3002/api/auth/callback
http://localhost:3000/api/auth/callback
https://your-app-name.vercel.app/api/auth/callback
```

### 2.2 Enable Email Authentication
1. In **Authentication** → **Providers**
2. **Email** should be enabled by default
3. Configure **Email Templates** (optional):
   - Customize signup confirmation email
   - Customize magic link email

### 2.3 Enable Google OAuth (Recommended)
1. Go to **Authentication** → **Providers**
2. Find **Google** and click **Enable**
3. You'll need Google OAuth credentials:

#### Get Google OAuth Credentials:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
5. Configure OAuth consent screen if prompted
6. Set **Application type** to "Web application"
7. Add **Authorized redirect URIs**:
   ```
   https://jiaajvvvdlpkulmbwauc.supabase.co/auth/v1/callback
   ```
8. Copy **Client ID** and **Client Secret**

#### Configure in Supabase:
1. Paste **Client ID** and **Client Secret** in Supabase Google provider settings
2. Click **Save**

## Step 3: Test Authentication

### 3.1 Test Email Authentication
1. Open your app: http://localhost:3002
2. Click **Sign In** → Go to login page
3. Enter your email address
4. Click **Send Magic Link**
5. Check your email and click the magic link
6. You should be redirected to the dashboard

### 3.2 Test Google OAuth
1. On the login page, click **Continue with Google**
2. Complete Google OAuth flow
3. You should be redirected to the dashboard

### 3.3 Verify Database Records
1. Go to **Table Editor** in Supabase
2. Check the **profiles** table
3. You should see your user profile created automatically

## Step 4: Test Core Features

### 4.1 Create a Resume
1. In the dashboard, click **New Resume**
2. Enter a title and select a template
3. Fill in some basic information
4. Verify data is saved (refresh the page)

### 4.2 Test Data Persistence
1. Create a resume with some content
2. Refresh the browser
3. Data should persist
4. Check **resumes** table in Supabase

## Step 5: Configure Public Sharing (Optional)

### 5.1 Set Up Public Profile
1. Go to **Profile Settings** in the app
2. Set a username
3. Toggle **Public Profile** to ON
4. Visit: http://localhost:3002/u/your-username

### 5.2 Share a Resume
1. Edit a resume
2. Toggle **Make Public** (when implemented)
3. Share the public link

## Troubleshooting

### Common Issues

#### 1. "Invalid redirect URL" Error
**Problem:** Authentication redirect fails
**Solution:** 
- Check redirect URLs in Supabase Auth settings
- Ensure URLs match exactly (including port numbers)

#### 2. "relation 'profiles' does not exist"
**Problem:** Database tables not created
**Solution:**
- Run the setup script in Supabase SQL Editor
- Check if script executed successfully

#### 3. Google OAuth Not Working
**Problem:** Google sign-in fails
**Solution:**
- Verify Google OAuth credentials
- Check authorized redirect URIs in Google Cloud Console
- Ensure Google+ API is enabled

#### 4. Session Not Persisting
**Problem:** User gets logged out on refresh
**Solution:**
- Check middleware configuration
- Verify Supabase client setup
- Check browser cookies

### Debug Steps

1. **Check Browser Console:**
   - Look for JavaScript errors
   - Check network requests to `/api/auth/*`

2. **Check Supabase Logs:**
   - Go to **Logs** in Supabase dashboard
   - Filter by Auth logs
   - Look for error messages

3. **Verify Environment Variables:**
   ```bash
   # Check if variables are loaded
   echo $NEXT_PUBLIC_SUPABASE_URL
   echo $NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

4. **Test API Endpoints:**
   ```bash
   # Test health endpoint
   curl http://localhost:3002/api/health
   
   # Test auth callback
   curl http://localhost:3002/api/auth/callback
   ```

## Security Checklist

- [ ] RLS policies are enabled and working
- [ ] Service role key is kept secret (not in frontend)
- [ ] Redirect URLs are properly configured
- [ ] Google OAuth credentials are secure
- [ ] Database access is restricted to authenticated users

## Next Steps After Setup

1. **Deploy to Production:**
   - Update environment variables for production
   - Configure production redirect URLs
   - Test authentication in production

2. **Enhance Security:**
   - Set up email verification requirements
   - Configure password policies
   - Add rate limiting

3. **Monitor Usage:**
   - Check Supabase dashboard for user activity
   - Monitor database usage
   - Set up alerts for errors

## Support

If you encounter issues:
1. Check this troubleshooting guide
2. Review Supabase documentation
3. Check the browser console for errors
4. Verify all environment variables are set correctly

---

**Your Supabase URL:** https://jiaajvvvdlpkulmbwauc.supabase.co
**Dashboard:** https://app.supabase.com/project/jiaajvvvdlpkulmbwauc