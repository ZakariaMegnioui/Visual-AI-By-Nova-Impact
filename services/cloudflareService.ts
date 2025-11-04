
import { SocialFormat, BrandInfo, GeneratedImage } from '../types';

// API URL - Uses Cloudflare Worker in production, local proxy in development
const API_URL = import.meta.env.VITE_WORKER_URL || 'http://localhost:8787';

// Available Cloudflare Workers AI text-to-image models
const TEXT_TO_IMAGE_MODELS = [
  '@cf/stabilityai/stable-diffusion-xl-base-1.0',
  '@cf/bytedance/stable-diffusion-xl-lightning',
  '@cf/lykon/dreamshaper-8-lcm',
] as const;

// Use the fastest model by default
const DEFAULT_MODEL = TEXT_TO_IMAGE_MODELS[1]; // stable-diffusion-xl-lightning

const createBlankCanvas = (format: SocialFormat): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = format.width;
    canvas.height = format.height;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Fill with white background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    resolve(canvas.toDataURL('image/png').split(',')[1]);
  });
};

const createImageWithLogo = (
  base64Logo: string,
  format: SocialFormat
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = format.width;
    canvas.height = format.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return reject(new Error('Could not get canvas context'));
    }

    // Fill with white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const logo = new Image();
    logo.onload = () => {
      const padding = Math.min(format.width, format.height) * 0.05;
      const logoAspectRatio = logo.width / logo.height;

      const maxLogoHeight = format.height * 0.15;
      const maxLogoWidth = format.width * 0.25;

      let logoHeight = maxLogoHeight;
      let logoWidth = logoHeight * logoAspectRatio;

      if (logoWidth > maxLogoWidth) {
        logoWidth = maxLogoWidth;
        logoHeight = logoWidth / logoAspectRatio;
      }

      const x = canvas.width - logoWidth - padding;
      const y = padding;

      ctx.drawImage(logo, x, y, logoWidth, logoHeight);

      resolve(canvas.toDataURL('image/png').split(',')[1]);
    };
    logo.onerror = (err) => {
      console.error("Failed to load logo for canvas composition:", err);
      resolve(createBlankCanvas(format));
    };
    logo.src = `data:image/png;base64,${base64Logo}`;
  });
};

const constructPrompt = (userPrompt: string, format: SocialFormat, brandKit: BrandInfo): string => {
  const colorList = brandKit.colors.map((c, index) => {
    if (c.name && c.name.trim()) {
      return `${c.name} (${c.hex})`;
    }
    return c.hex;
  }).join(', ');

  const dominantColor = brandKit.colors[0] ? brandKit.colors[0].hex : '#1E40AF';

  // Simplified prompt optimized for Stable Diffusion models
  const colorInstructions = brandKit.colors.length > 0
    ? `Use these brand colors: ${colorList}. Primary color: ${dominantColor}.`
    : `Use professional blue and modern colors.`;

  const logoSpace = brandKit.logo
    ? `Leave top-right corner clear for logo overlay.`
    : `Clean design, no logo needed.`;

  // Stable Diffusion works best with concise, descriptive prompts
  return `Professional social media marketing visual for insurance company JeSwitch.fr. ${userPrompt}. ${colorInstructions} ${logoSpace} Modern, clean design with typography using ${brandKit.font} font. High quality, crisp, professional agency-level design. ${format.width}x${format.height} dimensions. Include small text at bottom: "JeSwitch.fr - Votre assurance, plus simple." Positive, reassuring, trustworthy style. Ultra-detailed, sharp focus, no blur, perfect contrast.`;
};

const generateImageWithCloudflare = async (
  prompt: string,
  format: SocialFormat
): Promise<Blob> => {
  // Call Cloudflare Worker API
  const response = await fetch(`${API_URL}/api/generate-image`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: prompt,
      model: DEFAULT_MODEL,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error || `Worker API error: ${response.status}`
    );
  }

  const data = await response.json();

  if (!data.success || !data.image) {
    throw new Error('Invalid response from Worker API');
  }

  // Convert base64 back to blob
  const base64Data = data.image;
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: data.mimeType || 'image/png' });

  return blob;
};

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Extract base64 data after the comma
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const resizeAndOverlayLogo = async (
  generatedImageBlob: Blob,
  format: SocialFormat,
  logoBase64: string | null
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = format.width;
    canvas.height = format.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return reject(new Error('Could not get canvas context'));
    }

    const img = new Image();
    const url = URL.createObjectURL(generatedImageBlob);

    img.onload = () => {
      // Draw the generated image, resized to fit the canvas
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      // If there's a logo, overlay it on top
      if (logoBase64) {
        const logo = new Image();
        logo.onload = () => {
          const padding = Math.min(format.width, format.height) * 0.05;
          const logoAspectRatio = logo.width / logo.height;

          const maxLogoHeight = format.height * 0.15;
          const maxLogoWidth = format.width * 0.25;

          let logoHeight = maxLogoHeight;
          let logoWidth = logoHeight * logoAspectRatio;

          if (logoWidth > maxLogoWidth) {
            logoWidth = maxLogoWidth;
            logoHeight = logoWidth / logoAspectRatio;
          }

          const x = canvas.width - logoWidth - padding;
          const y = padding;

          ctx.drawImage(logo, x, y, logoWidth, logoHeight);

          resolve(canvas.toDataURL('image/png'));
        };
        logo.onerror = () => {
          // If logo fails to load, return without logo
          resolve(canvas.toDataURL('image/png'));
        };
        logo.src = `data:image/png;base64,${logoBase64}`;
      } else {
        resolve(canvas.toDataURL('image/png'));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load generated image'));
    };

    img.src = url;
  });
};

export const generateSocialVisuals = async (
  prompt: string,
  formats: SocialFormat[],
  brandKit: BrandInfo
): Promise<GeneratedImage[]> => {
  const generationPromises = formats.map(async (format) => {
    const internalPrompt = constructPrompt(prompt, format, brandKit);

    try {
      // Generate image with Cloudflare Workers AI
      const imageBlob = await generateImageWithCloudflare(internalPrompt, format);

      // Resize to target dimensions and overlay logo if provided
      const finalImageUrl = await resizeAndOverlayLogo(imageBlob, format, brandKit.logo);

      return {
        id: format.id,
        name: format.name,
        url: finalImageUrl,
      };
    } catch (error) {
      console.error(`Error generating image for ${format.name}:`, error);
      throw new Error(`Échec de la génération pour le format ${format.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  });

  return Promise.all(generationPromises);
};
