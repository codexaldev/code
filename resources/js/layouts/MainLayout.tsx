import type { ReactNode } from 'react';
import { CookieConsent } from '@/components/CookieConsent';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton';
import { CookieConsentProvider } from '@/contexts/CookieConsentContext';
import type { PublicCompanyConfig } from '@/types/company';

interface MainLayoutProps {
    company: PublicCompanyConfig;
    children: ReactNode;
}

export function MainLayout({ company, children }: MainLayoutProps) {
    return (
        <CookieConsentProvider
            analyticsId={company.analyticsId}
            legalVersion={company.legal.version}
        >
            <div className="min-h-svh bg-black text-[#F8FAFC]">
                <a
                    href="#main-content"
                    className="sr-only fixed top-4 left-4 z-50 inline-flex min-h-[44px] items-center border border-[#38BDF8] bg-[#060A12] px-4 py-2 font-mono text-xs tracking-wider text-[#F8FAFC] uppercase focus:not-sr-only"
                >
                    Saltar al contenido
                </a>

                <Navbar company={company} />

                <main id="main-content" tabIndex={-1} className="outline-none">
                    {children}
                </main>

                <Footer company={company} />

                <WhatsAppFloatingButton contact={company.contact} />

                <CookieConsent />
            </div>
        </CookieConsentProvider>
    );
}
