<?php

namespace App\Support;

class PublicCompanyData
{
    /**
     * Build the strictly whitelisted public company payload for Inertia responses.
     *
     * @return array{
     *     contact: array{
     *         whatsapp: string|null,
     *         whatsappMessage: string,
     *         emailParts: array{local: string, domain: string}|null
     *     },
     *     social: array{
     *         instagram: string|null,
     *         facebook: string|null,
     *         linkedin: string|null,
     *         googleBusiness: string|null
     *     },
     *     legal: array{
     *         name: string|null,
     *         taxId: string|null,
     *         address: string|null,
     *         country: string,
     *         complaintsBookUrl: string|null,
     *         version: string,
     *         updatedAt: string
     *     },
     *     analyticsId: string|null
     * }
     */
    public static function toArray(): array
    {
        return [
            'contact' => [
                'whatsapp' => self::sanitizeWhatsappNumber(
                    self::configString('company.contact.whatsapp'),
                ),
                'whatsappMessage' => self::configString(
                    'company.contact.whatsapp_message',
                    'Hola CODEXAL, me gustaría conversar sobre un proyecto tecnológico.',
                ),
                'emailParts' => self::encodeEmailParts(
                    self::configString('company.contact.email'),
                ),
            ],
            'social' => [
                'instagram' => self::sanitizePublicUrl(
                    self::configString('company.social.instagram'),
                ),
                'facebook' => self::sanitizePublicUrl(
                    self::configString('company.social.facebook'),
                ),
                'linkedin' => self::sanitizePublicUrl(
                    self::configString('company.social.linkedin'),
                ),
                'googleBusiness' => self::sanitizePublicUrl(
                    self::configString('company.social.google_business'),
                ),
            ],
            'legal' => [
                'name' => self::nullableString(
                    self::configString('company.legal.name'),
                ),
                'taxId' => self::nullableString(
                    self::configString('company.legal.tax_id'),
                ),
                'address' => self::nullableString(
                    self::configString('company.legal.address'),
                ),
                'country' => self::configString('company.legal.country', 'PE'),
                'complaintsBookUrl' => self::sanitizePublicUrl(
                    self::configString('company.legal.complaints_book_url'),
                ),
                'version' => self::configString('company.legal_version', '1.0.0'),
                'updatedAt' => self::configString(
                    'company.legal_updated_at',
                    '2026-12-04',
                ),
            ],
            'analyticsId' => self::sanitizeAnalyticsId(
                self::configString('company.analytics_id'),
            ),
        ];
    }

    /**
     * Read a string value from application config with a safe fallback.
     */
    private static function configString(string $key, string $default = ''): string
    {
        $value = config($key);

        if (! is_string($value)) {
            return $default;
        }

        $trimmed = trim($value);

        return $trimmed !== '' ? $trimmed : $default;
    }

    /**
     * Return null for empty strings.
     */
    private static function nullableString(string $value): ?string
    {
        $trimmed = trim($value);

        return $trimmed !== '' ? $trimmed : null;
    }

    /**
     * Keep only digits for a valid WhatsApp international number.
     */
    private static function sanitizeWhatsappNumber(string $rawNumber): ?string
    {
        $digits = preg_replace('/\D+/', '', $rawNumber);

        if (! is_string($digits) || strlen($digits) < 7) {
            return null;
        }

        return $digits;
    }

    /**
     * Allow only explicit HTTP(S) public URLs.
     */
    private static function sanitizePublicUrl(string $rawUrl): ?string
    {
        $trimmed = trim($rawUrl);

        if ($trimmed === '') {
            return null;
        }

        $validated = filter_var($trimmed, FILTER_VALIDATE_URL);

        if (! is_string($validated)) {
            return null;
        }

        $scheme = parse_url($validated, PHP_URL_SCHEME);

        if (! in_array($scheme, ['http', 'https'], true)) {
            return null;
        }

        return $validated;
    }

    /**
     * Accept only a valid GA4 measurement identifier (e.g. G-XXXXXXXXXX).
     */
    private static function sanitizeAnalyticsId(string $rawId): ?string
    {
        $trimmed = strtoupper(trim($rawId));

        if ($trimmed === '' || preg_match('/^G-[A-Z0-9]{4,20}$/', $trimmed) !== 1) {
            return null;
        }

        return $trimmed;
    }

    /**
     * Split and obfuscate an email address so the plain address never appears in initial HTML.
     *
     * @return array{local: string, domain: string}|null
     */
    private static function encodeEmailParts(string $email): ?array
    {
        $trimmed = trim($email);

        if ($trimmed === '' || filter_var($trimmed, FILTER_VALIDATE_EMAIL) === false) {
            return null;
        }

        $parts = explode('@', $trimmed, 2);

        if (count($parts) !== 2 || $parts[0] === '' || $parts[1] === '') {
            return null;
        }

        return [
            'local' => base64_encode(strrev($parts[0])),
            'domain' => base64_encode(strrev($parts[1])),
        ];
    }
}
