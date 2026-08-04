import { NextResponse } from 'next/server';

const ALLOWED_HOSTS = [
  'mphathisi.com',
  'studybreak.mphathisi.com',
  'cv.mphathisi.com',
  'okotunes.mphathisi.com',
  'idevmight.mphathisi.com',
  'notak.mphathisi.com',
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  try {
    const parsedUrl = new URL(targetUrl);
    const host = parsedUrl.hostname.toLowerCase();

    // Security check: confirm hostname matches user's allowed domains
    const isAllowed = ALLOWED_HOSTS.some((allowed) => host === allowed || host.endsWith('.' + allowed));
    if (!isAllowed) {
      return NextResponse.json({ error: 'Host not permitted' }, { status: 403 });
    }

    const startTime = Date.now();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000); // 7s timeout for cold starts

    let response: Response | null = null;
    let statusCode = 0;
    let errorMsg = '';

    try {
      // Try HEAD request first for fast lightweight check
      response = await fetch(targetUrl, {
        method: 'HEAD',
        headers: {
          'User-Agent': 'UptimeMonitor/1.0 (On-Demand Health Check)',
          'Cache-Control': 'no-cache',
        },
        signal: controller.signal,
      });

      // If HEAD is 405 Method Not Allowed, fallback to GET
      if (response.status === 405) {
        response = await fetch(targetUrl, {
          method: 'GET',
          headers: {
            'User-Agent': 'UptimeMonitor/1.0 (On-Demand Health Check)',
            'Cache-Control': 'no-cache',
          },
          signal: controller.signal,
        });
      }
      statusCode = response.status;
    } catch (err: any) {
      if (err.name === 'AbortError') {
        errorMsg = 'Connection timed out (7s)';
        statusCode = 504;
      } else {
        // Fallback GET attempt if network error on HEAD
        try {
          const fallbackResponse = await fetch(targetUrl, {
            method: 'GET',
            headers: {
              'User-Agent': 'UptimeMonitor/1.0 (On-Demand Health Check)',
            },
            signal: AbortSignal.timeout(5000),
          });
          statusCode = fallbackResponse.status;
        } catch (fallbackErr: any) {
          errorMsg = fallbackErr.message || 'Network unreachable';
          statusCode = 503;
        }
      }
    } finally {
      clearTimeout(timeoutId);
    }

    const responseTimeMs = Date.now() - startTime;
    const isUp = statusCode >= 200 && statusCode < 400;
    const isDegraded = isUp && responseTimeMs > 2500;

    let status: 'up' | 'degraded' | 'down' = 'down';
    if (isUp) {
      status = isDegraded ? 'degraded' : 'up';
    }

    return NextResponse.json({
      url: targetUrl,
      status,
      statusCode,
      responseTimeMs,
      checkedAt: new Date().toISOString(),
      error: errorMsg || undefined,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        url: targetUrl,
        status: 'down',
        statusCode: 500,
        responseTimeMs: 0,
        checkedAt: new Date().toISOString(),
        error: err.message || 'Invalid target URL',
      },
      { status: 500 }
    );
  }
}
