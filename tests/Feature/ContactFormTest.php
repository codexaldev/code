<?php

use Illuminate\Mail\Events\MessageSent;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Log;
use Symfony\Component\Mime\Email;

test('submits a valid contact inquiry and dispatches an email to the configured recipient', function () {
    Event::fake([MessageSent::class]);
    config()->set('company.contact.email', 'codexalnet@gmail.com');

    $response = $this->from(route('home'))->post(route('contact.store'), [
        'name' => 'Ana Pérez',
        'email' => 'ana@empresa.pe',
        'message' => 'Necesitamos un sistema web de gestión para nuestra operación.',
        'privacy_accepted' => '1',
        'website' => '',
    ]);

    $response
        ->assertRedirect(route('home'))
        ->assertSessionHasNoErrors();

    Event::assertDispatched(MessageSent::class, function (MessageSent $event): bool {
        $email = $event->message;

        if (! $email instanceof Email) {
            return false;
        }

        $recipients = array_map(
            static fn ($address): string => $address->getAddress(),
            $email->getTo(),
        );
        $replyTo = array_map(
            static fn ($address): string => $address->getAddress(),
            $email->getReplyTo(),
        );

        return in_array('codexalnet@gmail.com', $recipients, true)
            && in_array('ana@empresa.pe', $replyTo, true)
            && $email->getSubject() === 'Nuevo contacto web - Ana Pérez'
            && str_contains((string) $email->getTextBody(), 'Necesitamos un sistema web de gestión');
    });
});

test('logs the inquiry instead of failing when no recipient email is configured', function () {
    Event::fake([MessageSent::class]);
    config()->set('company.contact.email', '');

    Log::shouldReceive('info')
        ->once()
        ->with(
            'Contact form inquiry received without configured recipient email.',
            [
                'name' => 'Carlos Ruiz',
                'email' => 'carlos@empresa.pe',
            ],
        );

    $response = $this->from(route('home'))->post(route('contact.store'), [
        'name' => 'Carlos Ruiz',
        'email' => 'carlos@empresa.pe',
        'message' => 'Buscamos modernizar nuestra plataforma interna actual.',
        'privacy_accepted' => '1',
    ]);

    $response
        ->assertRedirect(route('home'))
        ->assertSessionHasNoErrors();

    Event::assertNotDispatched(MessageSent::class);
});

test('validates required contact fields with spanish error messages', function () {
    Event::fake([MessageSent::class]);

    $response = $this->from(route('home'))->post(route('contact.store'), [
        'name' => '',
        'email' => 'correo-invalido',
        'message' => 'Corto',
        'privacy_accepted' => '',
    ]);

    $response
        ->assertRedirect(route('home'))
        ->assertSessionHasErrors([
            'name' => 'Ingresa tu nombre.',
            'email' => 'Ingresa un correo electrónico válido.',
            'message' => 'El mensaje debe tener al menos 10 caracteres.',
            'privacy_accepted' => 'Debes aceptar la Política de privacidad para enviar el mensaje.',
        ]);

    Event::assertNotDispatched(MessageSent::class);
});

test('rejects submissions that fill the honeypot website field', function () {
    Event::fake([MessageSent::class]);
    config()->set('company.contact.email', 'codexalnet@gmail.com');

    $response = $this->from(route('home'))->post(route('contact.store'), [
        'name' => 'Bot Spam',
        'email' => 'bot@spam.example',
        'message' => 'Mensaje automatizado con contenido no deseado.',
        'privacy_accepted' => '1',
        'website' => 'https://spam.example',
    ]);

    $response
        ->assertRedirect(route('home'))
        ->assertSessionHasErrors(['website']);

    Event::assertNotDispatched(MessageSent::class);
});
