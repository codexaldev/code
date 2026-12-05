<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Company Public Identity & Contact Channels
    |--------------------------------------------------------------------------
    */

    'contact' => [
        'email' => (string) env('COMPANY_EMAIL', ''),
        'whatsapp' => (string) env('COMPANY_WHATSAPP', ''),
        'whatsapp_message' => (string) env(
            'COMPANY_WHATSAPP_MESSAGE',
            'Hola CODEXAL, me gustaría conversar sobre un proyecto tecnológico.',
        ),
    ],

    /*
    |--------------------------------------------------------------------------
    | Social Profiles
    |--------------------------------------------------------------------------
    */

    'social' => [
        'instagram' => (string) env('COMPANY_INSTAGRAM_URL', ''),
        'facebook' => (string) env('COMPANY_FACEBOOK_URL', ''),
        'linkedin' => (string) env('COMPANY_LINKEDIN_URL', ''),
        'google_business' => (string) env('COMPANY_GOOGLE_BUSINESS_URL', ''),
    ],

    /*
    |--------------------------------------------------------------------------
    | Legal Metadata & Compliance
    |--------------------------------------------------------------------------
    */

    'legal' => [
        'name' => (string) env('COMPANY_LEGAL_NAME', ''),
        'tax_id' => (string) env('COMPANY_TAX_ID', ''),
        'address' => (string) env('COMPANY_ADDRESS', ''),
        'country' => (string) env('COMPANY_COUNTRY', 'PE'),
        'complaints_book_url' => (string) env('COMPANY_COMPLAINTS_BOOK_URL', ''),
    ],

    'legal_version' => '1.0.0',

    'legal_updated_at' => (string) env('COMPANY_LEGAL_UPDATED_AT', '2026-12-04'),

    /*
    |--------------------------------------------------------------------------
    | Analytics
    |--------------------------------------------------------------------------
    */

    'analytics_id' => (string) env('COMPANY_ANALYTICS_ID', ''),

];
