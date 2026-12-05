import { Link } from '@inertiajs/react';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import type { NavigationItem, PublicCompanyConfig } from '@/types/company';

interface FooterProps {
    company: PublicCompanyConfig;
}

const LEGAL_NAV_ITEMS: readonly NavigationItem[] = [
    { id: 'legal-notice', href: '/legal-notice', label: 'Aviso legal' },
    { id: 'privacy-policy', href: '/privacy-policy', label: 'Privacidad' },
    { id: 'cookie-policy', href: '/cookie-policy', label: 'Cookies' },
    { id: 'terms', href: '/terms', label: 'Términos' },
] as const;

export function Footer({ company }: FooterProps) {
    const { isEnabled: hasAnalytics, openSettings } = useCookieConsent();
    const complaintsBookUrl = company.legal.complaintsBookUrl;
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-black">
            <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-3">
                        <img
                            src="/images/codexal-official-logo.webp"
                            alt=""
                            aria-hidden="true"
                            width={795}
                            height={873}
                            loading="lazy"
                            decoding="async"
                            className="h-6 w-6 shrink-0 object-contain opacity-85 mix-blend-screen"
                        />
                        <span className="font-sans text-sm font-normal tracking-[0.14em] text-[#F8FAFC]">
                            CODEXAL
                        </span>
                    </div>

                    <nav aria-label="Información legal">
                        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
                            {LEGAL_NAV_ITEMS.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex min-h-[44px] items-center font-sans text-sm font-light text-[#94A3B8] transition-colors duration-200 hover:text-[#F8FAFC]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}

                            {hasAnalytics && (
                                <li>
                                    <button
                                        type="button"
                                        onClick={openSettings}
                                        className="inline-flex min-h-[44px] cursor-pointer items-center font-sans text-sm font-light text-[#94A3B8] transition-colors duration-200 hover:text-[#38BDF8]"
                                    >
                                        Configurar cookies
                                    </button>
                                </li>
                            )}

                            {complaintsBookUrl && (
                                <li>
                                    <a
                                        href={complaintsBookUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-[44px] items-center font-sans text-sm font-light text-[#94A3B8] transition-colors duration-200 hover:text-[#F8FAFC]"
                                    >
                                        Libro de reclamaciones
                                    </a>
                                </li>
                            )}
                        </ul>
                    </nav>

                    <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                        © {currentYear} CODEXAL
                    </p>
                </div>
            </div>
        </footer>
    );
}
