<?php

use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\SecurityHeaders;
use App\Support\PublicCompanyData;
use App\Support\SeoMetadata;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->prepend(SecurityHeaders::class);

        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->respond(function (Response $response, Throwable $exception, Request $request): Response {
            if ($request->is('api/*') || ($request->expectsJson() && ! $request->inertia())) {
                return $response;
            }

            $status = $response->getStatusCode();

            if ($status === 404) {
                return Inertia::render('Errors/NotFound', [
                    'company' => PublicCompanyData::toArray(),
                    'status' => 404,
                ])
                    ->withViewData('seo', SeoMetadata::forPage(
                        title: 'Error 404 - Página no encontrada | Codexal',
                        description: 'La página solicitada no se encuentra disponible en CODEXAL.',
                        canonicalPath: '/',
                        robots: 'noindex, nofollow',
                    ))
                    ->toResponse($request)
                    ->setStatusCode(404);
            }

            if (in_array($status, [500, 503], true) && ! config('app.debug')) {
                return Inertia::render('Errors/ServerError', [
                    'company' => PublicCompanyData::toArray(),
                    'status' => $status,
                ])
                    ->withViewData('seo', SeoMetadata::forPage(
                        title: "Error {$status} | Codexal",
                        description: 'Ocurrió un inconveniente temporal en el servidor de CODEXAL.',
                        canonicalPath: '/',
                        robots: 'noindex, nofollow',
                    ))
                    ->toResponse($request)
                    ->setStatusCode($status);
            }

            return $response;
        });
    })->create();
