<?php

namespace App\Http\Middleware;

use App\Support\PublicCompanyData;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Apply per-request CSP nonces and defensive HTTP security headers.
     *
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = base64_encode(random_bytes(16));
        Vite::useCspNonce($nonce);

        $response = $next($request);

        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set(
            'Permissions-Policy',
            'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        );
        $response->headers->set(
            'Content-Security-Policy',
            $this->buildContentSecurityPolicy($nonce),
        );

        if (app()->isProduction()) {
            $response->headers->set(
                'Strict-Transport-Security',
                'max-age=31536000; includeSubDomains',
            );
        }

        return $response;
    }

    /**
     * Build a strict Content Security Policy with per-request nonces,
     * optional GA4 domains, and scoped Vite HMR origins only in local environment.
     */
    private function buildContentSecurityPolicy(string $nonce): string
    {
        $hasAnalytics = PublicCompanyData::toArray()['analyticsId'] !== null;
        $isLocal = app()->isLocal();

        $scriptSrc = ["'self'", "'nonce-{$nonce}'"];
        $styleSrc = ["'self'", "'unsafe-inline'"];
        $imgSrc = ["'self'", 'data:'];
        $fontSrc = ["'self'"];
        $connectSrc = ["'self'"];

        if ($hasAnalytics) {
            $scriptSrc[] = 'https://www.googletagmanager.com';
            $imgSrc[] = 'https://www.google-analytics.com';
            $imgSrc[] = 'https://region1.google-analytics.com';
            $imgSrc[] = 'https://www.googletagmanager.com';
            $connectSrc[] = 'https://www.google-analytics.com';
            $connectSrc[] = 'https://region1.google-analytics.com';
            $connectSrc[] = 'https://*.google-analytics.com';
            $connectSrc[] = 'https://www.googletagmanager.com';
        }

        if ($isLocal) {
            $viteHttpOrigins = [
                'http://localhost:5173',
                'http://127.0.0.1:5173',
            ];
            $viteWsOrigins = [
                'ws://localhost:5173',
                'ws://127.0.0.1:5173',
            ];

            $scriptSrc = [...$scriptSrc, ...$viteHttpOrigins];
            $styleSrc = [...$styleSrc, ...$viteHttpOrigins];
            $imgSrc = [...$imgSrc, ...$viteHttpOrigins];
            $fontSrc = [...$fontSrc, ...$viteHttpOrigins];
            $connectSrc = [...$connectSrc, ...$viteHttpOrigins, ...$viteWsOrigins];
        }

        $directives = [
            "default-src 'self'",
            'script-src '.implode(' ', $scriptSrc),
            'style-src '.implode(' ', $styleSrc),
            'img-src '.implode(' ', $imgSrc),
            "media-src 'self'",
            'font-src '.implode(' ', $fontSrc),
            'connect-src '.implode(' ', $connectSrc),
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'self'",
        ];

        return implode('; ', $directives);
    }
}
