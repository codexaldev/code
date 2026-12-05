<?php

use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;

test('serves all four legal routes with spanish html and public company metadata', function (string $routeName, string $expectedComponent) {
    $configuredEmail = 'legal@codexal.example';
    config()->set('company.contact.email', $configuredEmail);
    config()->set('company.legal.country', 'PE');
    config()->set('company.legal_version', '1.0.0');

    $response = $this->get(route($routeName));

    $response
        ->assertOk()
        ->assertSee('<html lang="es"', false)
        ->assertDontSee($configuredEmail, false)
        ->assertInertia(fn (Assert $page) => $page
            ->component($expectedComponent)
            ->where('company.legal.country', 'PE')
            ->where('company.legal.version', '1.0.0')
        );
})->with([
    'legal notice' => ['legal.notice', 'Legal/LegalNotice'],
    'privacy policy' => ['legal.privacy', 'Legal/PrivacyPolicy'],
    'cookie policy' => ['legal.cookies', 'Legal/CookiePolicy'],
    'terms' => ['legal.terms', 'Legal/Terms'],
]);

test('cookie policy exposes real runtime session cookie metadata and sanitizes analytics id', function () {
    config()->set('session.cookie', 'codexal-session');
    config()->set('session.lifetime', 120);
    config()->set('company.analytics_id', 'G-TEST12345');

    $this->get(route('legal.cookies'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Legal/CookiePolicy')
            ->where('cookieMetadata.sessionCookieName', 'codexal-session')
            ->where('cookieMetadata.sessionLifetimeMinutes', 120)
            ->where('company.analyticsId', 'G-TEST12345')
        );

    config()->set('company.analytics_id', '<script>alert(1)</script>');

    $this->get(route('legal.cookies'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Legal/CookiePolicy')
            ->where('company.analyticsId', null)
        );
});

test('returns a real 404 http status with custom inertia not found component', function () {
    $this->get('/ruta-que-no-existe-codexal')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Errors/NotFound')
            ->where('status', 404)
            ->has('company')
        );
});

test('returns custom inertia server error page without leaking exception details when debug is off', function () {
    config()->set('app.debug', false);

    Route::get('/_test-server-error', function () {
        throw new RuntimeException('SENSITIVE_INTERNAL_STACK_DETAIL');
    });

    $this->get('/_test-server-error')
        ->assertStatus(500)
        ->assertDontSee('SENSITIVE_INTERNAL_STACK_DETAIL', false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('Errors/ServerError')
            ->where('status', 500)
            ->has('company')
        );
});
