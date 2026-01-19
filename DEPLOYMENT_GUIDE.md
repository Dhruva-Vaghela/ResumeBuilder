# ResumeForge Deployment Guide

This guide will walk you through deploying ResumeForge to production using Supabase and Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier)
- Supabase account (free tier)
- Node.js 18+ installed locally

## Step 1: Supabase Setup

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `resumeforge-prod` (or your preferred name)
   - **Database Password**: Generate a strong password (save this!)
   - **Region**: Choose closest to your users
5. Click "Create new project"
6. Wait for project initialization (2-3 minutes)

### 1.2 Configure Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the contents of `supabase/schema.sql` from this repository
3. Paste into the SQL Editor and click **Run**
4. Verify tables were created in **Table Editor**

### 1.3 Configure Authentication

1. Go to **Authentication** → **Settings**
2. Configure **Site URL**:
   - For development: `http://localhost:3000`
   - For production: `https://your-app-name.vercel.app`
3. Configure **Redirect URLs**:
   - Add: `https://your-app-name.vercel.app/api/auth/callback`
   - Add: `http://localhost:3000/api/auth/callback` (for development)

### 1.4 Enable Google OAuth (Optional)

1. Go to **Authentication** → **Providers**
2. Enable **Google**
3. Get Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Enter Client ID and Client Secret in Supabase

### 1.5 Get API Keys

1. Go to **Settings** → **API**
2. Copy these values (you'll need them later):
   - **Project URL**: `https://your-project-ref.supabase.co`
   - **anon public key**: `eyJ...` (starts with eyJ)
   - **service_role key**: `eyJ...` (keep this secret!)

## Step 2: Vercel Deployment

### 2.1 Prepare Repository

1. Fork this repository or push to your own GitHub repo
2. Ensure all files are committed and pushed

### 2.2 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **New Project**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

### 2.3 Configure Environment Variables

In Vercel project settings, add these environment variables:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
NEXT_PUBLIC_APP_NAME=ResumeForge
```

### 2.4 Deploy

1. Click **Deploy**
2. Wait for build to complete (2-3 minutes)
3. Visit your deployed app at `https://your-app-name.vercel.app`

## Step 3: Post-Deployment Configuration

### 3.1 Update Supabase URLs

1. Go back to Supabase **Authentication** → **Settings**
2. Update **Site URL** to your Vercel domain
3. Ensure redirect URLs include your production domain

### 3.2 Test Authentication

1. Visit your deployed app
2. Try signing up with email
3. Check Supabase **Authentication** → **Users** to see new users
4. Test Google OAuth if enabled

### 3.3 Test Core Features

1. **Sign Up/Login**: Create account and sign in
2. **Resume Creation**: Create a new resume
3. **Data Persistence**: Refresh page, data should persist
4. **ATS Scoring**: Test ATS score calculation
5. **Cover Letters**: Create and edit cover letters

## Step 4: Domain Configuration (Optional)

### 4.1 Custom Domain

1. In Vercel project settings, go to **Domains**
2. Add your custom domain
3. Configure DNS records as instructed
4. Update environment variables with new domain

### 4.2 Update Supabase

1. Update **Site URL** in Supabase to your custom domain
2. Update redirect URLs accordingly

## Step 5: Monitoring & Maintenance

### 5.1 Vercel Analytics

1. Enable Vercel Analytics in project settings
2. Monitor performance and usage

### 5.2 Supabase Monitoring

1. Monitor database usage in Supabase dashboard
2. Check **Logs** for any errors
3. Monitor **Auth** usage

### 5.3 Error Tracking

Consider adding error tracking:
- Sentry
- LogRocket
- Vercel's built-in error tracking

## Troubleshooting

### Common Issues

#### 1. Authentication Redirect Errors
- **Problem**: "Invalid redirect URL" error
- **Solution**: Ensure all redirect URLs are added in Supabase Auth settings

#### 2. Database Connection Errors
- **Problem**: "Failed to fetch" errors
- **Solution**: Check environment variables are correctly set

#### 3. Build Failures
- **Problem**: Build fails on Vercel
- **Solution**: Check Node.js version compatibility and dependencies

#### 4. CORS Errors
- **Problem**: Cross-origin request blocked
- **Solution**: Verify Supabase project URL and API keys

### Debug Steps

1. **Check Vercel Logs**:
   - Go to Vercel project → Functions tab
   - Check runtime logs for errors

2. **Check Supabase Logs**:
   - Go to Supabase → Logs
   - Filter by API/Auth logs

3. **Local Testing**:
   ```bash
   # Test locally with production env vars
   cp .env.example .env.local
   # Add your production values
   npm run dev
   ```

## Security Checklist

- [ ] Environment variables are set correctly
- [ ] Service role key is kept secret
- [ ] RLS policies are enabled and tested
- [ ] Authentication redirect URLs are restricted
- [ ] HTTPS is enforced (automatic with Vercel)
- [ ] Database backups are configured (Supabase handles this)

## Performance Optimization

### 5.1 Vercel Optimizations

- Enable Edge Functions for API routes (if needed)
- Configure caching headers
- Use Vercel Image Optimization

### 5.2 Supabase Optimizations

- Add database indexes for frequently queried fields
- Use connection pooling (enabled by default)
- Monitor query performance

## Scaling Considerations

### Free Tier Limits

**Supabase Free Tier**:
- 500MB database storage
- 2GB bandwidth per month
- 50,000 monthly active users

**Vercel Free Tier**:
- 100GB bandwidth per month
- 1000 serverless function invocations per day

### Upgrade Path

When you exceed free tier limits:
1. **Supabase Pro**: $25/month for more storage and bandwidth
2. **Vercel Pro**: $20/month for more bandwidth and features

## Backup & Recovery

### Database Backups

Supabase automatically backs up your database:
- Point-in-time recovery (7 days on free tier)
- Daily backups (retained for 7 days)

### Manual Backup

```bash
# Export data (requires Supabase CLI)
supabase db dump --db-url "your-connection-string" > backup.sql
```

## Support

If you encounter issues:

1. Check this deployment guide
2. Review Supabase documentation
3. Check Vercel documentation
4. Open an issue in the GitHub repository

---

## Quick Reference

### Environment Variables Template

```bash
# .env.local (for local development)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ResumeForge
```

### Useful Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check
```

### Important URLs

- **Supabase Dashboard**: https://app.supabase.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Your App**: https://your-app-name.vercel.app
- **API Health Check**: https://your-app-name.vercel.app/api/health

---

**Deployment Complete!** 🎉

Your ResumeForge application is now live and ready for users to create professional, ATS-optimized resumes and cover letters.