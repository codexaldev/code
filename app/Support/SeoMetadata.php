<?php

namespace App\Support;

class SeoMetadata
{
    /**
     * Build server-rendered SEO, Open Graph, Twitter Card, and optional JSON-LD metadata.
     *
     * @return array{
     *     title: string,
     *     description: string,
     *     canonical: string,
     *     robots: string,
     *     ogType: string,
     *     ogImage: string|null,
     *     ogImageAlt: string,
     *     jsonLd: list<array<string, mixed>>
     * }
     */
    public static function forPage(
        string $title,
        string $description,
        string $canonicalPath,
        string $robots = 'index, follow',
        bool $includeHomeJsonLd = false,
    ): array {
        $canonical = self::canonicalUrl($canonicalPath);
        $ogImage = file_exists(public_path('images/og-image.jpg'))
            ? url('/images/og-image.jpg')
            : null;

        return [
            'title' => $title,
            'description' => $description,
            'canonical' => $canonical,
            'robots' => $robots,
            'ogType' => 'website',
            'ogImage' => $ogImage,
            'ogImageAlt' => 'CODEXAL - Desarrollo de software a medida, plataformas digitales y seguridad digital',
            'jsonLd' => $includeHomeJsonLd ? self::homeJsonLd($canonical, $ogImage) : [],
        ];
    }

    /**
     * Default metadata for the CODEXAL home landing page.
     *
     * @return array{
     *     title: string,
     *     description: string,
     *     canonical: string,
     *     robots: string,
     *     ogType: string,
     *     ogImage: string|null,
     *     ogImageAlt: string,
     *     jsonLd: list<array<string, mixed>>
     * }
     */
    public static function forHome(): array
    {
        return self::forPage(
            title: 'Desarrollo de software | Codexal',
            description: 'CODEXAL: desarrollo de software a medida, sistemas de gestión empresarial, desarrollo web, optimización y seguridad digital para negocios.',
            canonicalPath: '/',
            robots: 'index, follow',
            includeHomeJsonLd: true,
        );
    }

    /**
     * Safe fallback metadata if a view renders without explicit controller SEO data.
     *
     * @return array{
     *     title: string,
     *     description: string,
     *     canonical: string,
     *     robots: string,
     *     ogType: string,
     *     ogImage: string|null,
     *     ogImageAlt: string,
     *     jsonLd: list<array<string, mixed>>
     * }
     */
    public static function fallback(): array
    {
        return self::forPage(
            title: 'Desarrollo de software | Codexal',
            description: 'Desarrollo de software a medida, plataformas digitales y seguridad digital para negocios.',
            canonicalPath: '/',
            robots: 'index, follow',
            includeHomeJsonLd: false,
        );
    }

    /**
     * Build Schema.org Organization, WebSite, and conditional LocalBusiness JSON-LD graphs.
     *
     * @return list<array<string, mixed>>
     */
    private static function homeJsonLd(string $siteUrl, ?string $ogImage): array
    {
        $company = PublicCompanyData::toArray();
        $rawEmail = self::sanitizeEmail(config('company.contact.email'));

        $sameAs = array_values(array_filter([
            $company['social']['instagram'],
            $company['social']['facebook'],
            $company['social']['linkedin'],
            $company['social']['googleBusiness'],
        ], static fn (?string $url): bool => $url !== null));

        /** @var array<string, mixed> $organization */
        $organization = [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => $company['legal']['name'] ?? 'CODEXAL',
            'alternateName' => 'CODEXAL',
            'url' => $siteUrl,
            'description' => 'Desarrollo de software a medida, paneles administrativos, desarrollo web, optimización y seguridad digital para negocios.',
        ];

        if ($ogImage !== null) {
            $organization['logo'] = url('/apple-touch-icon.png');
            $organization['image'] = $ogImage;
        }

        if ($sameAs !== []) {
            $organization['sameAs'] = $sameAs;
        }

        if ($rawEmail !== null) {
            $organization['email'] = $rawEmail;
        }

        if ($company['contact']['whatsapp'] !== null) {
            $organization['telephone'] = '+'.$company['contact']['whatsapp'];
        }

        /** @var array<string, mixed> $website */
        $website = [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            'name' => 'CODEXAL',
            'url' => $siteUrl,
            'inLanguage' => 'es',
        ];

        $graphs = [$organization, $website];

        if ($company['legal']['address'] !== null) {
            /** @var array<string, mixed> $localBusiness */
            $localBusiness = [
                '@context' => 'https://schema.org',
                '@type' => 'LocalBusiness',
                'name' => $company['legal']['name'] ?? 'CODEXAL',
                'url' => $siteUrl,
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => $company['legal']['address'],
                    'addressCountry' => $company['legal']['country'],
                ],
            ];

            if ($ogImage !== null) {
                $localBusiness['image'] = $ogImage;
            }

            if ($rawEmail !== null) {
                $localBusiness['email'] = $rawEmail;
            }

            if ($company['contact']['whatsapp'] !== null) {
                $localBusiness['telephone'] = '+'.$company['contact']['whatsapp'];
            }

            if ($sameAs !== []) {
                $localBusiness['sameAs'] = $sameAs;
            }

            $graphs[] = $localBusiness;
        }

        return $graphs;
    }

    /**
     * Resolve a clean canonical URL without trailing slash except for root.
     */
    private static function canonicalUrl(string $path): string
    {
        if ($path === '/' || $path === '') {
            return rtrim(url('/'), '/').'/';
        }

        return url($path);
    }

    /**
     * Return a validated email string or null.
     */
    private static function sanitizeEmail(mixed $value): ?string
    {
        if (! is_string($value)) {
            return null;
        }

        $trimmed = trim($value);

        if ($trimmed === '' || filter_var($trimmed, FILTER_VALIDATE_EMAIL) === false) {
            return null;
        }

        return $trimmed;
    }
}
