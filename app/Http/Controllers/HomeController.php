<?php

namespace App\Http\Controllers;

use App\Support\PublicCompanyData;
use App\Support\SeoMetadata;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Render the public CODEXAL landing page with sanitized public company data and SSR SEO metadata.
     */
    public function index(): Response
    {
        return Inertia::render('Home', [
            'company' => PublicCompanyData::toArray(),
        ])->withViewData('seo', SeoMetadata::forHome());
    }
}
