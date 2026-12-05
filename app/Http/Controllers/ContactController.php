<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    /**
     * Handle a validated public contact form submission.
     */
    public function store(StoreContactRequest $request): RedirectResponse
    {
        /** @var array{name: string, email: string, message: string} $validated */
        $validated = $request->safe()->only(['name', 'email', 'message']);

        $recipient = config('company.contact.email');
        $body = implode("\n\n", [
            'Nuevo mensaje desde la web de CODEXAL',
            "Nombre: {$validated['name']}",
            "Correo: {$validated['email']}",
            "Mensaje:\n{$validated['message']}",
        ]);

        if (is_string($recipient) && filter_var(trim($recipient), FILTER_VALIDATE_EMAIL) !== false) {
            Mail::raw($body, static function (Message $mail) use ($recipient, $validated): void {
                $mail->to(trim($recipient))
                    ->replyTo($validated['email'], $validated['name'])
                    ->subject("Nuevo contacto web - {$validated['name']}");
            });
        } else {
            Log::info('Contact form inquiry received without configured recipient email.', [
                'name' => $validated['name'],
                'email' => $validated['email'],
            ]);
        }

        return back();
    }
}
