<?php

namespace App\Http\Controllers;

use App\Support\PublicCompanyData;
use App\Support\SeoMetadata;
use Inertia\Inertia;
use Inertia\Response;

class LegalController extends Controller
{
    /**
     * Render the legal notice page.
     */
    public function legalNotice(): Response
    {
        return Inertia::render('Legal/LegalNotice', [
            'company' => PublicCompanyData::toArray(),
        ])->withViewData('seo', SeoMetadata::forPage(
            title: 'Aviso legal | Codexal',
            description: 'Información legal del titular del sitio web de CODEXAL, objeto informativo, propiedad intelectual y jurisdicción aplicable en Perú.',
            canonicalPath: '/legal-notice',
        ));
    }

    /**
     * Render the privacy policy page.
     */
    public function privacyPolicy(): Response
    {
        return Inertia::render('Legal/PrivacyPolicy', [
            'company' => PublicCompanyData::toArray(),
        ])->withViewData('seo', SeoMetadata::forPage(
            title: 'Política de privacidad | Codexal',
            description: 'Tratamiento de datos personales en CODEXAL bajo el marco normativo de Perú (Ley N.° 29733 y D.S. N.° 016-2024-JUS).',
            canonicalPath: '/privacy-policy',
        ));
    }

    /**
     * Render the cookie policy page with live runtime session cookie metadata.
     */
    public function cookiePolicy(): Response
    {
        $sessionCookie = config('session.cookie');
        $sessionLifetime = config('session.lifetime', 120);
        $sessionSameSite = config('session.same_site', 'lax');

        return Inertia::render('Legal/CookiePolicy', [
            'company' => PublicCompanyData::toArray(),
            'cookieMetadata' => [
                'sessionCookieName' => is_string($sessionCookie) && $sessionCookie !== ''
                    ? $sessionCookie
                    : 'laravel-session',
                'sessionLifetimeMinutes' => is_numeric($sessionLifetime)
                    ? (int) $sessionLifetime
                    : 120,
                'sessionSameSite' => is_string($sessionSameSite) && $sessionSameSite !== ''
                    ? ucfirst(strtolower($sessionSameSite))
                    : 'Lax',
            ],
        ])->withViewData('seo', SeoMetadata::forPage(
            title: 'Política de cookies | Codexal',
            description: 'Detalle transparente de las cookies reales que emite el sitio web de CODEXAL y cómo gestionar o retirar tu consentimiento.',
            canonicalPath: '/cookie-policy',
        ));
    }

    /**
     * Render the terms and conditions page.
     */
    public function terms(): Response
    {
        return Inertia::render('Legal/Terms', [
            'company' => PublicCompanyData::toArray(),
        ])->withViewData('seo', SeoMetadata::forPage(
            title: 'Términos y condiciones | Codexal',
            description: 'Condiciones de acceso y uso del sitio web informativo de CODEXAL bajo la normativa aplicable en Perú.',
            canonicalPath: '/terms',
        ));
    }
}
