<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;

class SeoController extends Controller
{
    /**
     * Serve the dynamic XML sitemap containing the home and legal routes.
     */
    public function sitemap(): Response
    {
        $rawUpdatedAt = config('company.legal_updated_at', '2026-12-04');
        $lastMod = is_string($rawUpdatedAt) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $rawUpdatedAt) === 1
            ? $rawUpdatedAt
            : now()->toDateString();

        $entries = [
            ['loc' => rtrim(url('/'), '/').'/', 'changefreq' => 'weekly', 'priority' => '1.0'],
            ['loc' => url('/legal-notice'), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => url('/privacy-policy'), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => url('/cookie-policy'), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => url('/terms'), 'changefreq' => 'yearly', 'priority' => '0.3'],
        ];

        $lines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ];

        foreach ($entries as $entry) {
            $loc = htmlspecialchars($entry['loc'], ENT_XML1 | ENT_QUOTES, 'UTF-8');
            $lines[] = '    <url>';
            $lines[] = "        <loc>{$loc}</loc>";
            $lines[] = "        <lastmod>{$lastMod}</lastmod>";
            $lines[] = "        <changefreq>{$entry['changefreq']}</changefreq>";
            $lines[] = "        <priority>{$entry['priority']}</priority>";
            $lines[] = '    </url>';
        }

        $lines[] = '</urlset>';

        return response(implode("\n", $lines)."\n", 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }

    /**
     * Serve the dynamic robots.txt file pointing crawlers to the XML sitemap.
     */
    public function robots(): Response
    {
        $sitemapUrl = url('/sitemap.xml');

        $content = implode("\n", [
            'User-agent: *',
            'Allow: /',
            '',
            "Sitemap: {$sitemapUrl}",
            '',
        ]);

        return response($content, 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
        ]);
    }
}
