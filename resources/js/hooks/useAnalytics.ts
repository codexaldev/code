import { useEffect } from 'react';
import { clearAnalyticsCookies } from '@/lib/consent';

const GA_SCRIPT_SELECTOR = 'script[data-codexal-ga="true"]';
const GA4_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/i;

type GtagFunction = (...args: unknown[]) => void;

interface AnalyticsWindow extends Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
    [key: `ga-disable-${string}`]: boolean | undefined;
}

/**
 * Dynamically load Google Analytics 4 strictly after explicit opt-in consent.
 * Stops tracking and deletes _ga* cookies immediately when consent is absent or revoked.
 */
export function useAnalytics(
    analyticsId: string | null,
    hasAnalyticsConsent: boolean,
): void {
    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') {
            return;
        }

        const normalizedId = analyticsId?.trim().toUpperCase() ?? '';

        if (!normalizedId || !GA4_ID_PATTERN.test(normalizedId)) {
            return;
        }

        const win = window as unknown as AnalyticsWindow;
        const disableKey: `ga-disable-${string}` = `ga-disable-${normalizedId}`;

        if (!hasAnalyticsConsent) {
            win[disableKey] = true;

            const existingScript = document.querySelector(GA_SCRIPT_SELECTOR);
            existingScript?.remove();

            clearAnalyticsCookies();

            return;
        }

        win[disableKey] = false;
        win.dataLayer = win.dataLayer ?? [];

        if (typeof win.gtag !== 'function') {
            win.gtag = function gtag(...args: unknown[]) {
                win.dataLayer?.push(args);
            };
        }

        const existingScript = document.querySelector(GA_SCRIPT_SELECTOR);

        if (!existingScript) {
            const script = document.createElement('script');
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(normalizedId)}`;
            script.dataset.codexalGa = 'true';
            document.head.appendChild(script);
        }

        const cookieFlags =
            window.location.protocol === 'https:'
                ? 'SameSite=Lax;Secure'
                : 'SameSite=Lax';

        win.gtag('js', new Date());
        win.gtag('config', normalizedId, {
            anonymize_ip: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            cookie_flags: cookieFlags,
        });
    }, [analyticsId, hasAnalyticsConsent]);
}
