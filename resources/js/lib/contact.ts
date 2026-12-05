import type {
    CompanyContact,
    CompanySocialLinks,
    EncodedEmailParts,
    PrimaryCtaResolution,
} from '@/types/company';

const DEFAULT_EMAIL_SUBJECT = 'Consulta sobre proyecto tecnológico - CODEXAL';

/**
 * Build a WhatsApp click-to-chat URL with an encoded prefilled message.
 * Returns null if the phone number is empty or invalid.
 */
export function buildWhatsAppUrl(
    phoneNumber: string | null,
    message: string,
): string | null {
    if (!phoneNumber) {
        return null;
    }

    const digitsOnly = phoneNumber.replace(/\D+/g, '');

    if (digitsOnly.length < 7) {
        return null;
    }

    const trimmedMessage = message.trim();

    if (trimmedMessage === '') {
        return `https://wa.me/${digitsOnly}`;
    }

    return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(trimmedMessage)}`;
}

/**
 * Format an international WhatsApp digit string for readable public display.
 */
export function formatWhatsAppNumber(
    phoneNumber: string | null,
): string | null {
    if (!phoneNumber) {
        return null;
    }

    const digitsOnly = phoneNumber.replace(/\D+/g, '');

    if (digitsOnly.length < 7) {
        return null;
    }

    if (digitsOnly.startsWith('51') && digitsOnly.length === 11) {
        return `+51 ${digitsOnly.slice(2, 5)} ${digitsOnly.slice(5, 8)} ${digitsOnly.slice(8)}`;
    }

    return `+${digitsOnly}`;
}

/**
 * Decode an obfuscated email address strictly on the client.
 * Never call during server-side rendering so the raw address stays out of initial HTML.
 */
export function decodeProtectedEmail(
    parts: EncodedEmailParts | null,
): string | null {
    if (!parts || typeof window === 'undefined') {
        return null;
    }

    try {
        const local = window.atob(parts.local).split('').reverse().join('');
        const domain = window.atob(parts.domain).split('').reverse().join('');

        if (local === '' || domain === '') {
            return null;
        }

        return `${local}@${domain}`;
    } catch {
        return null;
    }
}

/**
 * Resolve the single conversion CTA following the strict WhatsApp-first fallback rule:
 * 1. WhatsApp if configured.
 * 2. Client-assembled ProtectedEmail if WhatsApp is missing.
 * 3. Hidden ('none') if both channels are absent.
 */
export function resolvePrimaryCta(
    contact: CompanyContact,
): PrimaryCtaResolution {
    const whatsappHref = buildWhatsAppUrl(
        contact.whatsapp,
        contact.whatsappMessage,
    );

    if (whatsappHref) {
        return {
            channel: 'whatsapp',
            href: whatsappHref,
        };
    }

    if (contact.emailParts) {
        return {
            channel: 'email',
            emailParts: contact.emailParts,
            subject: DEFAULT_EMAIL_SUBJECT,
        };
    }

    return { channel: 'none' };
}

export interface VisibleSocialItem {
    key: keyof CompanySocialLinks;
    label: string;
    href: string;
}

const SOCIAL_LABELS: Record<keyof CompanySocialLinks, string> = {
    instagram: 'Instagram',
    facebook: 'Facebook',
    linkedin: 'LinkedIn',
    googleBusiness: 'Google Business',
};

/**
 * Filter configured public social channels, omitting empty values so no '#' placeholders exist.
 */
export function getVisibleSocialLinks(
    social: CompanySocialLinks,
): VisibleSocialItem[] {
    const keys: Array<keyof CompanySocialLinks> = [
        'instagram',
        'facebook',
        'linkedin',
        'googleBusiness',
    ];

    return keys.reduce<VisibleSocialItem[]>((items, key) => {
        const rawUrl = social[key];

        if (rawUrl && /^https?:\/\//i.test(rawUrl.trim())) {
            items.push({
                key,
                label: SOCIAL_LABELS[key],
                href: rawUrl.trim(),
            });
        }

        return items;
    }, []);
}
