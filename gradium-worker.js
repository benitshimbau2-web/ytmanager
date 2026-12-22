
// Cinema3D Gradium Worker — Cloudflare Workers

const API = 'https://api.gradium.ai/api';

function allowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  const configured = (env.ALLOWED_ORIGINS || 'https://benitshimbau2-web.github.io')
    .split(',').map(x => x.trim()).filter(Boolean);
  return configured.includes(origin) ? origin : '';
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin)
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = allowedOrigin(request, env);

    if (!origin) {
      return new Response('Origin not allowed', { status: 403 });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin)
      });
    }

    if (!env.GRADIUM_API_KEY) {
      return json({
        detail: 'Secret GRADIUM_API_KEY manquant dans Cloudflare Worker.'
      }, 500, origin);
    }

    const url = new URL(request.url);
    const upstreamHeaders = {
      'x-api-key': env.GRADIUM_API_KEY
    };

    try {
      if (url.pathname === '/api/health' && request.method === 'GET') {
        const check = await fetch(
          `${API}/voices/?limit=1&skip=0`,
          { headers: upstreamHeaders }
        );

        const body = await check.text();

        if (!check.ok) {
          return json({
            detail: `Gradium HTTP ${check.status}: ${body.slice(0, 250)}`
          }, check.status, origin);
        }

        return json({
          ok: true,
          message: 'Clé Gradium valide.'
        }, 200, origin);
      }

      if (url.pathname === '/api/voices' && request.method === 'GET') {
        const params = new URLSearchParams();

        for (const key of ['include_catalog', 'limit', 'skip']) {
          if (url.searchParams.has(key)) {
            params.set(key, url.searchParams.get(key));
          }
        }

        const upstream = await fetch(
          `${API}/voices/?${params.toString()}`,
          { headers: upstreamHeaders }
        );

        const body = await upstream.text();

        return new Response(body, {
          status: upstream.status,
          headers: {
            'Content-Type':
              upstream.headers.get('Content-Type') || 'application/json',
            ...corsHeaders(origin)
          }
        });
      }

      if (url.pathname === '/api/tts' && request.method === 'POST') {
        let payload;

        try {
          payload = await request.json();
        } catch {
          return json({
            detail: 'Corps JSON invalide.'
          }, 400, origin);
        }

        if (
          !payload ||
          typeof payload.text !== 'string' ||
          !payload.text.trim() ||
          typeof payload.voice_id !== 'string' ||
          !payload.voice_id.trim()
        ) {
          return json({
            detail: 'Les champs text et voice_id sont obligatoires.'
          }, 400, origin);
        }

        const upstream = await fetch(`${API}/speech/tts`, {
          method: 'POST',
          headers: {
            ...upstreamHeaders,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: payload.text,
            voice_id: payload.voice_id,
            output_format: 'wav',
            only_audio: true
          })
        });

        if (!upstream.ok) {
          const detail = await upstream.text();

          return json({
            detail: `Gradium HTTP ${upstream.status}: ${detail.slice(0, 350)}`
          }, upstream.status, origin);
        }

        const headers = new Headers(corsHeaders(origin));

        headers.set(
          'Content-Type',
          upstream.headers.get('Content-Type') || 'audio/wav'
        );

        headers.set('Cache-Control', 'no-store');

        return new Response(upstream.body, {
          status: upstream.status,
          headers
        });
      }

      return json({
        detail: 'Route inconnue. Utilise /api/health, /api/voices ou /api/tts.'
      }, 404, origin);

    } catch (error) {
      return json({
        detail: error?.message || 'Erreur interne du Worker.'
      }, 502, origin);
    }
  }
};
