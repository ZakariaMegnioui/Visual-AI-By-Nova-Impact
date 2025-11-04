# JeSwitch.fr Social Visual Generator

A React-based application that generates professional social media visuals using **Cloudflare Workers AI** free text-to-image models. Create branded images for Instagram, Facebook, Twitter, LinkedIn, and more!

## Features

- Generate social media visuals in multiple formats (Instagram Post, Story, Facebook, Twitter, LinkedIn)
- Uses **Cloudflare Workers AI** with free text-to-image models (Stable Diffusion XL)
- Custom brand kit support (logo, colors, fonts)
- Real-time preview and download
- Responsive design with dark mode support

## Available AI Models

This project uses Cloudflare Workers AI which provides free access to:
- `@cf/stabilityai/stable-diffusion-xl-base-1.0` - Standard quality
- `@cf/bytedance/stable-diffusion-xl-lightning` - Fast generation (default)
- `@cf/lykon/dreamshaper-8-lcm` - Creative style

## Prerequisites

Before you begin, ensure you have:
- Node.js (v18 or higher)
- npm or yarn package manager
- A Cloudflare account (free tier works!)

## Getting Started

### 1. Get Your Cloudflare Credentials

#### Step 1: Create a Cloudflare Account
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/sign-up)
2. Sign up for a free account
3. Verify your email address

#### Step 2: Get Your Account ID
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click on "Workers & Pages" in the left sidebar
3. Your **Account ID** is displayed on the right side of the page
4. Copy it - you'll need it for the `.env` file

#### Step 3: Create an API Token
1. Go to [API Tokens page](https://dash.cloudflare.com/profile/api-tokens)
2. Click "Create Token"
3. Click "Get started" next to "Create Custom Token"
4. Configure your token:
   - **Token name**: `Social Visual Generator` (or any name you prefer)
   - **Permissions**:
     - Account → Workers AI → Read
   - **Account Resources**:
     - Include → Your account
   - **TTL**: Choose your preferred expiration (or leave as default)
5. Click "Continue to summary"
6. Click "Create Token"
7. **IMPORTANT**: Copy the token immediately - you won't be able to see it again!

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

1. Create or update the `.env` file in the project root:

```env
VITE_CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id_here
VITE_CLOUDFLARE_API_TOKEN=your_cloudflare_api_token_here
```

2. Replace the placeholder values:
   - `VITE_CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID from Step 2
   - `VITE_CLOUDFLARE_API_TOKEN`: Your API Token from Step 3

**Example:**
```env
VITE_CLOUDFLARE_ACCOUNT_ID=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
VITE_CLOUDFLARE_API_TOKEN=abcdef123456_YourActualTokenHere_xyz789
```

### 4. Run the Application

You need to run **both** the backend and frontend:

#### Option A: Using Cloudflare Worker (Recommended for Production-like Testing)

Terminal 1 (Start Cloudflare Worker locally):
```bash
npm run worker:dev
```

Terminal 2 (Start Frontend):
```bash
npm run dev
```

Or run both together:
```bash
npm run dev:worker
```

The Worker will run on `http://localhost:8787`
The frontend will run on `http://localhost:5173`

#### Option B: Using Node.js Proxy (Alternative)

```bash
npm run dev:full
```

The proxy server will run on `http://localhost:3001`
The frontend will run on `http://localhost:5173`

**Note:** You need to update `VITE_WORKER_URL` in your `.env` to use the proxy:
```env
VITE_WORKER_URL=http://localhost:3001
```

## Usage

1. **Enter a Prompt**: Describe the visual you want to generate
   - Example: "Happy family comparing insurance quotes on a tablet"

2. **Select Formats**: Choose one or more social media formats
   - Instagram Post (1080x1080)
   - Instagram Story (1080x1920)
   - Facebook Post (1200x630)
   - Twitter Post (1200x675)
   - LinkedIn Post (1200x627)

3. **Customize Brand Kit** (Optional):
   - Upload your logo (PNG recommended)
   - Set brand colors
   - Choose typography

4. **Generate**: Click "Générer les visuels" to create your images

5. **Download**: Click the download button on any generated image

## Project Structure

```
jeswitch.fr-social-visual-generator/
├── worker/
│   └── index.js                 # Cloudflare Worker (backend API)
├── wrangler.toml                # Worker configuration
├── server.js                    # Alternative: Node.js proxy (local dev)
├── services/
│   └── cloudflareService.ts    # API client (frontend)
├── components/
│   ├── ControlPanel.tsx        # Input controls and brand kit
│   ├── PreviewArea.tsx         # Generated images display
│   └── ...
├── App.tsx                      # Main application component
├── types.ts                     # TypeScript type definitions
├── constants.ts                 # Social format definitions
├── .env                         # Environment variables (not in git)
├── .gitignore                   # Git ignore file (protects .env)
├── DEPLOYMENT.md                # Full deployment guide
└── README.md                    # This file
```

## How It Works

1. **Architecture**:
   - **Frontend**: React/Vite app (runs on port 5173 locally)
   - **Backend**: Cloudflare Worker (runs on port 8787 locally, or your-worker.workers.dev in production)
   - Worker handles Cloudflare AI API calls to avoid CORS issues

2. **Image Generation Flow**:
   - User enters prompt and selects formats
   - Frontend sends request to Cloudflare Worker
   - Worker calls Cloudflare Workers AI API (using AI binding)
   - Stable Diffusion generates the image
   - Image is returned, resized, and logo is overlaid
   - Ready to download!

3. **Why Use a Worker?**:
   - Cloudflare AI API doesn't support CORS from browsers
   - Worker runs on Cloudflare's edge (super fast!)
   - No servers to manage, scales automatically
   - 100% free for this use case

## Troubleshooting

### CORS Error / Network Error
- **Solution**: Make sure the Cloudflare Worker is running
- Run `npm run worker:dev` in a separate terminal
- Worker should be running on `http://localhost:8787`
- Check that port 8787 is not being used by another application

### "Cloudflare credentials not set" Error
- Make sure your `.env` file exists and contains both variables
- Variables must start with `VITE_` prefix
- Restart **both** the proxy server and frontend after changing `.env`

### "Cloudflare API error: 401" or "403"
- Your API token may be invalid or expired
- Check that your token has "Workers AI → Read" permission
- Verify your Account ID is correct in the `.env` file

### "Cloudflare API error: 429"
- You've hit the rate limit (free tier: 10,000 requests/day)
- Wait a few minutes and try again
- Consider upgrading your Cloudflare plan if needed

### Images are blurry or low quality
- Try switching to a different model in `cloudflareService.ts` (line 15)
- Increase `num_steps` in `server.js` (line 36) - slower but better quality
- Make your prompt more specific and detailed

### "Proxy server error" or Connection Refused
- Ensure the proxy server is running (`npm run server`)
- Check that nothing else is using port 3001
- Try restarting both servers

## API Rate Limits (Free Tier)

Cloudflare Workers AI free tier includes:
- 10,000 requests per day
- No credit card required
- Perfect for development and small projects

## Deploying to Production

This app is designed to deploy to Cloudflare (100% free!).

### Quick Deploy

1. **Deploy the Worker (Backend):**
   ```bash
   npx wrangler login
   npm run worker:deploy
   ```
   Copy the Worker URL you receive!

2. **Deploy to Cloudflare Pages (Frontend):**
   - Push your code to GitHub
   - Go to [Cloudflare Pages](https://pages.cloudflare.com/)
   - Connect your repository
   - Set build command: `npm run build`
   - Set build output directory: `dist`
   - Add environment variable:
     - Name: `VITE_WORKER_URL`
     - Value: Your Worker URL from step 1

### Full Deployment Guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step instructions.

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Cloudflare Workers** - Backend API (serverless)
- **Cloudflare Workers AI** - Text-to-image generation
- **Cloudflare Pages** - Frontend hosting
- **Stable Diffusion XL** - AI model
- **Tailwind CSS** - Styling

## Contributing

Feel free to submit issues and pull requests!

## License

MIT License - feel free to use this project for your own purposes.

## Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify your Cloudflare credentials
3. Check browser console for detailed error messages
4. Open an issue on GitHub with error details

---

**Made with ❤️ for JeSwitch.fr**
