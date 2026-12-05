import { useCookieConsent } from '@/contexts/CookieConsentContext';
import { buildWhatsAppUrl } from '@/lib/contact';
import { cn } from '@/lib/utils';
import type { CompanyContact } from '@/types/company';

interface WhatsAppFloatingButtonProps {
    contact: CompanyContact;
}

export function WhatsAppFloatingButton({
    contact,
}: WhatsAppFloatingButtonProps) {
    const { isBannerVisible } = useCookieConsent();
    const whatsappHref = buildWhatsAppUrl(
        contact.whatsapp,
        contact.whatsappMessage,
    );

    if (!whatsappHref) {
        return null;
    }

    return (
        <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir a CODEXAL por WhatsApp"
            className={cn(
                'fixed right-5 z-30 inline-flex h-12 min-h-[48px] w-12 min-w-[48px] items-center justify-center border border-[#38BDF8]/65 bg-[#060A12]/90 text-[#F8FAFC] backdrop-blur-md transition-[background-color,border-color,color,transform,bottom] duration-300 hover:border-[#38BDF8] hover:bg-[#F8FAFC] hover:text-black focus-visible:border-[#38BDF8] motion-safe:hover:-translate-y-0.5 sm:right-8',
                isBannerVisible
                    ? 'bottom-[calc(13rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(9.5rem+env(safe-area-inset-bottom,0px))] lg:bottom-[calc(6.5rem+env(safe-area-inset-bottom,0px))]'
                    : 'bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))]',
            )}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96C2.08 13.71 2.54 15.42 3.41 16.93L2 22L7.21 20.63C8.67 21.43 10.33 21.86 12.03 21.86H12.04C17.54 21.86 22 17.4 22 11.9C22 9.24 20.96 6.74 19.08 4.86C17.2 2.98 14.7 2 12.04 2ZM12.04 20.19H12.03C10.54 20.19 9.09 19.79 7.82 19.03L7.52 18.85L4.43 19.66L5.25 16.65L5.06 16.34C4.23 15.02 3.79 13.5 3.79 11.95C3.79 7.41 7.49 3.71 12.04 3.71C14.24 3.71 16.31 4.57 17.87 6.13C19.43 7.69 20.29 9.76 20.29 11.96C20.29 16.51 16.59 20.19 12.04 20.19ZM16.57 14.01C16.32 13.88 15.1 13.28 14.87 13.2C14.64 13.11 14.48 13.07 14.31 13.32C14.14 13.57 13.67 14.13 13.52 14.3C13.38 14.47 13.23 14.49 12.98 14.36C12.73 14.24 11.93 13.97 10.98 13.13C10.24 12.47 9.74 11.66 9.6 11.41C9.45 11.16 9.58 11.03 9.71 10.9C9.82 10.79 9.96 10.61 10.08 10.47C10.21 10.32 10.25 10.22 10.33 10.05C10.42 9.88 10.37 9.74 10.31 9.61C10.25 9.49 9.75 8.26 9.54 7.77C9.34 7.29 9.13 7.35 8.98 7.34C8.84 7.33 8.67 7.33 8.5 7.33C8.33 7.33 8.06 7.39 7.83 7.64C7.6 7.89 6.96 8.49 6.96 9.72C6.96 10.94 7.85 12.13 7.98 12.3C8.1 12.47 9.74 14.99 12.24 16.07C12.83 16.33 13.3 16.48 13.66 16.6C14.26 16.79 14.8 16.76 15.23 16.7C15.71 16.63 16.71 16.09 16.92 15.51C17.13 14.92 17.13 14.42 17.07 14.32C17 14.21 16.82 14.13 16.57 14.01Z"
                    fill="currentColor"
                />
            </svg>
        </a>
    );
}
