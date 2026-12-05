<?php

use Inertia\Testing\AssertableInertia as Assert;

test('renders the home page in spanish with default public company metadata', function () {
    config()->set('company.contact.whatsapp', '');
    config()->set('company.contact.email', '');
    config()->set('company.legal.country', 'PE');
    config()->set('company.analytics_id', '');

    $response = $this->get(route('home'));

    $response
        ->assertOk()
        ->assertSee('<html lang="es"', false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('company.contact.whatsapp', null)
            ->where('company.contact.emailParts', null)
            ->where('company.legal.country', 'PE')
            ->where('company.legal.version', '1.0.0')
            ->where('company.analyticsId', null)
        );
});

test('sanitizes whatsapp number and rejects unsafe social urls', function () {
    config()->set('company.contact.whatsapp', '+51 999-888-777');
    config()->set('company.contact.whatsapp_message', 'Hola CODEXAL');
    config()->set('company.social.instagram', 'https://instagram.com/codexal');
    config()->set('company.social.facebook', 'javascript:alert(1)');
    config()->set('company.social.linkedin', '');
    config()->set('company.social.google_business', 'ftp://invalid.example');

    $response = $this->get(route('home'));

    $response
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('company.contact.whatsapp', '51999888777')
            ->where('company.contact.whatsappMessage', 'Hola CODEXAL')
            ->where('company.social.instagram', 'https://instagram.com/codexal')
            ->where('company.social.facebook', null)
            ->where('company.social.linkedin', null)
            ->where('company.social.googleBusiness', null)
        );
});

test('obfuscates contact email in inertia props and never leaks app secrets', function () {
    $configuredEmail = 'contacto@codexal.example';
    config()->set('company.contact.email', $configuredEmail);

    $response = $this->get(route('home'));

    $response
        ->assertOk()
        ->assertDontSee((string) config('app.key'), false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->missing('company.contact.email')
            ->where('company.contact.emailParts.local', base64_encode(strrev('contacto')))
            ->where('company.contact.emailParts.domain', base64_encode(strrev('codexal.example')))
        );
});
