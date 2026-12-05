<?php

test('renders server-side seo metadata, og tags, twitter card, manifest, and json-ld on home', function () {
    config()->set('company.legal.name', 'CODEXAL S.A.C.');
    config()->set('company.legal.address', 'Av. Ejemplo 123, Lima');
    config()->set('company.legal.country', 'PE');
    config()->set('company.contact.email', 'hola@codexal.example');
    config()->set('company.contact.whatsapp', '51999888777');
    config()->set('company.social.instagram', '');
    config()->set('company.social.facebook', '');
    config()->set('company.social.linkedin', 'https://linkedin.com/company/codexal');
    config()->set('company.social.google_business', 'https://g.page/r/codexal');

    $response = $this->get(route('home'));
    $html = (string) $response->getContent();

    $response
        ->assertOk()
        ->assertSee('<title inertia>Desarrollo de software | Codexal</title>', false)
        ->assertSee('<link rel="icon" href="/favicon.ico?v=3" sizes="any">', false)
        ->assertSee('<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3">', false)
        ->assertSee('<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=3">', false)
        ->assertSee('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2">', false)
        ->assertSee('<link rel="manifest" href="/site.webmanifest">', false)
        ->assertSee('<meta name="theme-color" content="#000000">', false)
        ->assertSee('<link rel="canonical"', false)
        ->assertSee('property="og:title" content="Desarrollo de software | Codexal"', false)
        ->assertSee('property="og:description"', false)
        ->assertSee('property="og:image"', false)
        ->assertSee('name="twitter:card" content="summary_large_image"', false)
        ->assertSee('application/ld+json', false);

    preg_match_all('/<script type="application\/ld\+json">(.*?)<\/script>/s', $html, $matches);
    expect($matches[1])->toHaveCount(3);

    $schemas = array_map(
        static fn (string $raw): array => json_decode($raw, true, 512, JSON_THROW_ON_ERROR),
        $matches[1],
    );

    expect($schemas[0]['@type'])->toBe('Organization')
        ->and($schemas[0]['email'])->toBe('hola@codexal.example')
        ->and($schemas[0]['telephone'])->toBe('+51999888777')
        ->and($schemas[0]['sameAs'])->toBe([
            'https://linkedin.com/company/codexal',
            'https://g.page/r/codexal',
        ])
        ->and($schemas[1]['@type'])->toBe('WebSite')
        ->and($schemas[2]['@type'])->toBe('LocalBusiness')
        ->and($schemas[2]['address']['streetAddress'])->toBe('Av. Ejemplo 123, Lima');
});

test('omits local business, email, telephone, and sameAs from json-ld when unconfigured', function () {
    config()->set('company.legal.address', '');
    config()->set('company.contact.email', '');
    config()->set('company.contact.whatsapp', '');
    config()->set('company.social.instagram', '');
    config()->set('company.social.facebook', '');
    config()->set('company.social.linkedin', '');
    config()->set('company.social.google_business', '');

    $html = (string) $this->get(route('home'))->assertOk()->getContent();

    preg_match_all('/<script type="application\/ld\+json">(.*?)<\/script>/s', $html, $matches);
    expect($matches[1])->toHaveCount(2);

    $organization = json_decode($matches[1][0], true, 512, JSON_THROW_ON_ERROR);
    expect($organization)->not->toHaveKeys(['email', 'telephone', 'sameAs']);
});

test('serves dynamic sitemap.xml and robots.txt with home and all four legal routes', function () {
    $sitemapResponse = $this->get(route('seo.sitemap'));
    $sitemapResponse
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
        ->assertSee('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', false)
        ->assertSee(url('/legal-notice'), false)
        ->assertSee(url('/privacy-policy'), false)
        ->assertSee(url('/cookie-policy'), false)
        ->assertSee(url('/terms'), false);

    $robotsResponse = $this->get(route('seo.robots'));
    $robotsResponse
        ->assertOk()
        ->assertHeader('Content-Type', 'text/plain; charset=UTF-8')
        ->assertSee('User-agent: *', false)
        ->assertSee('Allow: /', false)
        ->assertSee('Sitemap: '.url('/sitemap.xml'), false);
});

test('applies security headers and unique nonce csp without unsafe-eval', function () {
    config()->set('company.analytics_id', '');

    $first = $this->get(route('home'));
    $second = $this->get(route('home'));

    $first
        ->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
        ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');

    $cspFirst = (string) $first->headers->get('Content-Security-Policy');
    $cspSecond = (string) $second->headers->get('Content-Security-Policy');

    expect($cspFirst)
        ->toContain("default-src 'self'")
        ->toContain("object-src 'none'")
        ->toContain("frame-ancestors 'self'")
        ->toContain("'nonce-")
        ->not->toContain('unsafe-eval')
        ->not->toContain('googletagmanager.com')
        ->and($cspFirst)->not->toBe($cspSecond);
});

test('allows ga4 domains in csp only when company analytics id is configured', function () {
    config()->set('company.analytics_id', 'G-CODEXAL999');

    $response = $this->get(route('home'))->assertOk();
    $csp = (string) $response->headers->get('Content-Security-Policy');

    expect($csp)
        ->toContain('https://www.googletagmanager.com')
        ->toContain('https://www.google-analytics.com');
});

test('applies security headers and server-side noindex meta on 404 responses', function () {
    $response = $this->get('/ruta-inexistente-seo-test');

    $response
        ->assertNotFound()
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('Content-Security-Policy')
        ->assertSee('<meta name="robots" content="noindex, nofollow">', false);
});
