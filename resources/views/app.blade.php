@php
    $seoData = $seo ?? \App\Support\SeoMetadata::fallback();
    $isHomeComponent = ($page['component'] ?? '') === 'Home';
@endphp
<!DOCTYPE html>
<html lang="es" class="dark">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="theme-color" content="#000000">
        <meta name="robots" content="{{ $seoData['robots'] }}">

        <link rel="icon" href="/favicon.ico?v=3" sizes="any">
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3">
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=3">
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=3">
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2">
        <link rel="manifest" href="/site.webmanifest">
        <link rel="canonical" href="{{ $seoData['canonical'] }}">

        @if ($isHomeComponent)
            <link rel="preload" as="image" href="/images/hero-poster.webp?v=2" type="image/webp" fetchpriority="high">
        @endif

        <meta property="og:locale" content="es_PE">
        <meta property="og:type" content="{{ $seoData['ogType'] }}">
        <meta property="og:site_name" content="CODEXAL">
        <meta property="og:title" content="{{ $seoData['title'] }}">
        <meta property="og:description" content="{{ $seoData['description'] }}">
        <meta property="og:url" content="{{ $seoData['canonical'] }}">
        @if ($seoData['ogImage'])
            <meta property="og:image" content="{{ $seoData['ogImage'] }}">
            <meta property="og:image:width" content="1200">
            <meta property="og:image:height" content="630">
            <meta property="og:image:alt" content="{{ $seoData['ogImageAlt'] }}">
        @endif

        <meta name="twitter:card" content="{{ $seoData['ogImage'] ? 'summary_large_image' : 'summary' }}">
        <meta name="twitter:title" content="{{ $seoData['title'] }}">
        <meta name="twitter:description" content="{{ $seoData['description'] }}">
        @if ($seoData['ogImage'])
            <meta name="twitter:image" content="{{ $seoData['ogImage'] }}">
        @endif

        @foreach ($seoData['jsonLd'] as $schemaGraph)
            <script type="application/ld+json">{!! json_encode($schemaGraph, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_THROW_ON_ERROR) !!}</script>
        @endforeach

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title inertia>{{ $seoData['title'] }}</title>
            <meta head-key="description" name="description" content="{{ $seoData['description'] }}">
        </x-inertia::head>
    </head>
    <body class="bg-black font-sans text-[#F8FAFC] antialiased selection:bg-[#38BDF8]/30 selection:text-[#F8FAFC]">
        <x-inertia::app />
    </body>
</html>
