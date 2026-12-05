import type { ConsentMethod, ConsentRecord } from '@/types/company';

export const CONSENT_COOKIE_NAME = 'codexal_consent';
export const CONSENT_MAX_AGE_DAYS = 180;
export const CONSENT_MAX_AGE_SECONDS = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60;

const VALID_METHODS: readonly ConsentMethod[] = [
    'banner_accept',
    'banner_reject',
    'settings',
];

function getCookieValue(name: string): string | null {
    if (typeof document === 'undefined') {
        return null;
    }

    const encodedPrefix = `${encodeURIComponent(name)}=`;
    const segments = document.cookie.split(';');

    for (const segment of segments) {
        const trimmed = segment.trim();

        if (trimmed.startsWith(encodedPrefix)) {
            return trimmed.slice(encodedPrefix.length);
        }
    }

    return null;
}

function isValidConsentRecord(value: unknown): value is ConsentRecord {
    if (!value || typeof value !== 'object') {
        return false;
    }

    const candidate = value as Record<string, unknown>;

    if (
        typeof candidate.version !== 'string' ||
        typeof candidate.timestamp !== 'string' ||
        typeof candidate.method !== 'string' ||
        !VALID_METHODS.includes(candidate.method as ConsentMethod)
    ) {
        return false;
    }

    if (!candidate.choices || typeof candidate.choices !== 'object') {
        return false;
    }

    const choices = candidate.choices as Record<string, unknown>;

    return choices.necessary === true && typeof choices.analytics === 'boolean';
}

/**
 * Read and validate the first-party consent cookie.
 * Returns null if absent, malformed, outdated by legal_version, or expired (> 6 months).
 */
export function readConsentRecord(
    expectedVersion: string,
): ConsentRecord | null {
    const rawValue = getCookieValue(CONSENT_COOKIE_NAME);

    if (!rawValue) {
        return null;
    }

    try {
        const parsed: unknown = JSON.parse(decodeURIComponent(rawValue));

        if (!isValidConsentRecord(parsed)) {
            return null;
        }

        if (parsed.version !== expectedVersion) {
            return null;
        }

        const timestampMs = Date.parse(parsed.timestamp);

        if (Number.isNaN(timestampMs)) {
            return null;
        }

        const ageMs = Date.now() - timestampMs;

        if (ageMs < 0 || ageMs > CONSENT_MAX_AGE_SECONDS * 1000) {
            return null;
        }

        return parsed;
    } catch {
        return null;
    }
}

/**
 * Persist user consent strictly in the first-party browser cookie (no IP, no server storage).
 */
export function writeConsentRecord(
    version: string,
    analytics: boolean,
    method: ConsentMethod,
): ConsentRecord {
    const record: ConsentRecord = {
        version,
        timestamp: new Date().toISOString(),
        choices: {
            necessary: true,
            analytics,
        },
        method,
    };

    if (typeof document !== 'undefined') {
        const encoded = encodeURIComponent(JSON.stringify(record));
        const secureFlag =
            typeof window !== 'undefined' &&
            window.location.protocol === 'https:'
                ? '; Secure'
                : '';

        document.cookie = `${CONSENT_COOKIE_NAME}=${encoded}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
    }

    return record;
}

/**
 * Actively delete Google Analytics cookies (_ga, _ga_*, _gid, _gat*) across current and parent domains.
 */
export function clearAnalyticsCookies(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
        return;
    }

    const analyticsCookieNames = document.cookie
        .split(';')
        .map((segment) => segment.trim().split('=')[0] ?? '')
        .filter((name) => /^(_ga(_.*)?|_gid|_gat(_.*)?)$/i.test(name));

    const hostname = window.location.hostname;
    const domainCandidates: Array<string | null> = [null, hostname];

    if (hostname.includes('.') && !/^\d+(\.\d+){3}$/.test(hostname)) {
        const parts = hostname.split('.');

        for (let i = 0; i <= parts.length - 2; i += 1) {
            domainCandidates.push(`.${parts.slice(i).join('.')}`);
        }
    }

    const expiry = 'Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0';

    for (const cookieName of analyticsCookieNames) {
        for (const domain of domainCandidates) {
            const domainAttr = domain ? `; Domain=${domain}` : '';
            document.cookie = `${cookieName}=; Path=/; ${expiry}; SameSite=Lax${domainAttr}`;
        }
    }
}
