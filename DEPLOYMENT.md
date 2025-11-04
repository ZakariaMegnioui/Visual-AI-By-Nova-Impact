# Deployment Guide - Cloudflare Worker + Pages

This guide will walk you through deploying your application to Cloudflare using Workers and Pages (100% free!).

## Overview

We'll deploy two parts:
1. **Cloudflare Worker** - Backend API (handles image generation)
2. **Cloudflare Pages** - Frontend (React app)

## Prerequisites

- Cloudflare account (free tier works!)
- Wrangler CLI installed (comes with npm install)
- Git repository (GitHub, GitLab, or Bitbucket)

---

## Part 1: Deploy the Cloudflare Worker (Backend)

The Worker handles API calls to Cloudflare AI and avoids CORS issues.

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Login to Cloudflare via Wrangler

```bash
npx wrangler login
```

This will open your browser and ask you to authorize Wrangler.

### Step 3: Test Worker Locally (Optional)

```bash
npm run worker:dev
```

The worker will run at `http://localhost:8787`

You can test it:
```bash
curl http://localhost:8787/api/health
```

### Step 4: Deploy the Worker

```bash
npm run worker:deploy
```

After deployment, you'll see output like:
```
Published jeswitch-image-generator (X.XX sec)
  https://jeswitch-image-generator.YOUR-SUBDOMAIN.workers.dev
```

**IMPORTANT:** Copy this URL! You'll need it for the frontend.

---

## Part 2: Deploy the Frontend to Cloudflare Pages

### Option A: Deploy via GitHub (Recommended)

#### Step 1: Push Your Code to GitHub

If you haven't already:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

#### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click **Workers & Pages** in the left sidebar
3. Click **Create Application**
4. Click the **Pages** tab
5. Click **Connect to Git**
6. Select your repository
7. Click **Begin setup**

#### Step 3: Configure Build Settings

```
Project name: jeswitch-social-generator (or your choice)
Production branch: main
Build command: npm run build
Build output directory: dist
```

#### Step 4: Add Environment Variable

Click **Environment variables** and add:

```
Variable name: VITE_WORKER_URL
Value: https://jeswitch-image-generator.YOUR-SUBDOMAIN.workers.dev
```

(Use the Worker URL from Part 1, Step 4)

#### Step 5: Deploy

Click **Save and Deploy**

Your site will be live at: `https://jeswitch-social-generator.pages.dev`

---

### Option B: Deploy via Direct Upload (Quick Test)

If you don't want to use Git:

#### Step 1: Build Your Project

First, update your `.env` file with the Worker URL:

```env
VITE_WORKER_URL=https://jeswitch-image-generator.YOUR-SUBDOMAIN.workers.dev
```

Build the project:

```bash
npm run build
```

#### Step 2: Deploy to Pages

```bash
npx wrangler pages deploy dist --project-name=jeswitch-social-generator
```

---

## Part 3: Verify Everything Works

1. Visit your Cloudflare Pages URL
2. Enter a prompt: "Happy family using insurance app"
3. Select a format (Instagram Post)
4. Click "Générer les visuels"
5. Image should generate successfully!

---

## Updating Your Deployment

### Update the Worker

Make changes to `worker/index.js`, then:

```bash
npm run worker:deploy
```

### Update the Frontend

**If using Git:**
Just push to your repository:
```bash
git add .
git commit -m "Update frontend"
git push
```

Cloudflare Pages will auto-deploy!

**If using direct upload:**
```bash
npm run build
npx wrangler pages deploy dist --project-name=jeswitch-social-generator
```

---

## Custom Domain (Optional)

### For the Worker:

1. Go to your Worker in the Cloudflare Dashboard
2. Click **Triggers** tab
3. Click **Add Custom Domain**
4. Enter your domain (e.g., `api.yourdomain.com`)

### For Pages:

1. Go to your Pages project
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain (e.g., `app.yourdomain.com`)

---

## Troubleshooting

### Worker deployment fails

**Error: "No such binding: AI"**
- Solution: Make sure your `wrangler.toml` has the `[ai]` binding

**Error: "Authentication required"**
- Solution: Run `npx wrangler login` again

### Frontend shows "Worker API error"

**Check:**
1. Worker is deployed and running: `curl https://YOUR-WORKER-URL/api/health`
2. Environment variable `VITE_WORKER_URL` is set correctly in Pages
3. Worker URL doesn't have a trailing slash

### Images not generating

**Check Worker logs:**
```bash
npx wrangler tail jeswitch-image-generator
```

Then try generating an image and watch the logs.

---

## Cost (FREE!)

Both services are on Cloudflare's free tier:

**Workers:**
- 100,000 requests/day
- No credit card required

**Pages:**
- Unlimited sites
- Unlimited requests
- 500 builds/month

**Workers AI:**
- 10,000 AI requests/day
- Free forever

---

## Next Steps

- Add a custom domain
- Set up preview deployments for PRs
- Monitor usage in Cloudflare Dashboard
- Add more AI models

---

**Need help?** Check the [Cloudflare Workers docs](https://developers.cloudflare.com/workers/) or [Pages docs](https://developers.cloudflare.com/pages/)
