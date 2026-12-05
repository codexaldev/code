<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    /**
     * Determine if the visitor is authorized to submit a contact inquiry.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the contact form submission.
     *
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:180'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
            'privacy_accepted' => ['accepted'],
            'website' => ['nullable', 'string', 'max:0'],
        ];
    }

    /**
     * Spanish user-facing validation messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Ingresa tu nombre.',
            'name.min' => 'El nombre debe tener al menos 2 caracteres.',
            'name.max' => 'El nombre no puede superar los 120 caracteres.',
            'email.required' => 'Ingresa tu correo electrónico.',
            'email.email' => 'Ingresa un correo electrónico válido.',
            'email.max' => 'El correo no puede superar los 180 caracteres.',
            'message.required' => 'Cuéntanos brevemente sobre tu proyecto.',
            'message.min' => 'El mensaje debe tener al menos 10 caracteres.',
            'message.max' => 'El mensaje no puede superar los 2000 caracteres.',
            'privacy_accepted.accepted' => 'Debes aceptar la Política de privacidad para enviar el mensaje.',
            'website.max' => 'No se pudo procesar el envío.',
        ];
    }
}
