import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { useAnalytics } from '@/hooks/useAnalytics';
import {
    clearAnalyticsCookies,
    readConsentRecord,
    writeConsentRecord,
} from '@/lib/consent';
import type { ConsentRecord } from '@/types/company';

interface CookieConsentContextValue {
    isEnabled: boolean;
    consent: ConsentRecord | null;
    hasAnalyticsConsent: boolean;
    isBannerVisible: boolean;
    isSettingsOpen: boolean;
    acceptAll: () => void;
    rejectAll: () => void;
    saveSettings: (analytics: boolean) => void;
    openSettings: () => void;
    closeSettings: () => void;
}

const DEFAULT_CONTEXT: CookieConsentContextValue = {
    isEnabled: false,
    consent: null,
    hasAnalyticsConsent: false,
    isBannerVisible: false,
    isSettingsOpen: false,
    acceptAll: () => {},
    rejectAll: () => {},
    saveSettings: () => {},
    openSettings: () => {},
    closeSettings: () => {},
};

const CookieConsentContext =
    createContext<CookieConsentContextValue>(DEFAULT_CONTEXT);

interface CookieConsentProviderProps {
    analyticsId: string | null;
    legalVersion: string;
    children: ReactNode;
}

export function CookieConsentProvider({
    analyticsId,
    legalVersion,
    children,
}: CookieConsentProviderProps) {
    const isEnabled = Boolean(analyticsId && analyticsId.trim() !== '');
    const [isHydrated, setIsHydrated] = useState(false);
    const [consent, setConsent] = useState<ConsentRecord | null>(null);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    useEffect(() => {
        if (!isEnabled) {
            setConsent(null);
            setIsHydrated(true);

            return;
        }

        const stored = readConsentRecord(legalVersion);
        setConsent(stored);
        setIsHydrated(true);
    }, [isEnabled, legalVersion]);

    const hasAnalyticsConsent = Boolean(
        isEnabled && consent?.choices.analytics,
    );
    const isBannerVisible =
        isEnabled && isHydrated && consent === null && !isSettingsOpen;

    useAnalytics(analyticsId, hasAnalyticsConsent);

    function acceptAll() {
        if (!isEnabled) {
            return;
        }

        const updated = writeConsentRecord(legalVersion, true, 'banner_accept');
        setConsent(updated);
        setIsSettingsOpen(false);
    }

    function rejectAll() {
        if (!isEnabled) {
            return;
        }

        const updated = writeConsentRecord(
            legalVersion,
            false,
            'banner_reject',
        );
        clearAnalyticsCookies();
        setConsent(updated);
        setIsSettingsOpen(false);
    }

    function saveSettings(analytics: boolean) {
        if (!isEnabled) {
            return;
        }

        const updated = writeConsentRecord(legalVersion, analytics, 'settings');

        if (!analytics) {
            clearAnalyticsCookies();
        }

        setConsent(updated);
        setIsSettingsOpen(false);
    }

    function openSettings() {
        if (!isEnabled) {
            return;
        }

        setIsSettingsOpen(true);
    }

    function closeSettings() {
        setIsSettingsOpen(false);
    }

    return (
        <CookieConsentContext.Provider
            value={{
                isEnabled,
                consent,
                hasAnalyticsConsent,
                isBannerVisible,
                isSettingsOpen,
                acceptAll,
                rejectAll,
                saveSettings,
                openSettings,
                closeSettings,
            }}
        >
            {children}
        </CookieConsentContext.Provider>
    );
}

export function useCookieConsent(): CookieConsentContextValue {
    return useContext(CookieConsentContext);
}
