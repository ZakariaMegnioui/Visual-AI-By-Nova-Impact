/**
 * Cloudflare Worker - Image Generation Proxy
 * This worker handles requests from the frontend and calls Cloudflare AI
 */

export default {
  async fetch(request, env) {
    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
        },
      });
    }

    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === '/api/health' || url.pathname === '/health') {
      return new Response(
        JSON.stringify({ status: 'ok', message: 'Worker is running' }),
        {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    // Image generation endpoint
    if (url.pathname === '/api/generate-image' && request.method === 'POST') {
      try {
        const { prompt, model } = await request.json();

        if (!prompt) {
          return new Response(
            JSON.stringify({ error: 'Prompt is required' }),
            {
              status: 400,
              headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
              },
            }
          );
        }

        const selectedModel = model || '@cf/bytedance/stable-diffusion-xl-lightning';

        // Call Cloudflare AI directly from the Worker
        const aiResponse = await env.AI.run(selectedModel, {
          prompt: prompt,
          num_steps: 20,
        });

        // Convert the response to base64
        const base64Image = arrayBufferToBase64(aiResponse);

        return new Response(
          JSON.stringify({
            success: true,
            image: base64Image,
            mimeType: 'image/png',
          }),
          {
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
            },
          }
        );
      } catch (error) {
        console.error('Error generating image:', error);
        return new Response(
          JSON.stringify({
            error: 'Failed to generate image',
            details: error.message,
          }),
          {
            status: 500,
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
            },
          }
        );
      }
    }

    // Default 404 response
    return new Response(
      JSON.stringify({ error: 'Not found' }),
      {
        status: 404,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  },
};

/**
 * Convert ArrayBuffer to base64 string
 */
function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
