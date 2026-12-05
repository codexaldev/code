import type { MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import { decodeProtectedEmail } from '@/lib/contact';
import type { EncodedEmailParts } from '@/types/company';

interface ProtectedEmailProps {
    emailParts: EncodedEmailParts;
    label?: string;
    subject?: string;
    className?: string;
    ariaLabel?: string;
    variant?: 'button' | 'inline';
}

function buildMailtoHref(email: string, subject?: string): string {
    if (!subject) {
        return `mailto:${email}`;
    }

    return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Client-assembled mailto link so raw email addresses never appear in initial HTML.
 */
export function ProtectedEmail({
    emailParts,
    label,
    subject,
    className,
    ariaLabel,
    variant = 'button',
}: ProtectedEmailProps) {
    const [decodedAddress, setDecodedAddress] = useState<string | null>(null);

    useEffect(() => {
        const email = decodeProtectedEmail(emailParts);

        if (email) {
            setDecodedAddress(email);
        }
    }, [emailParts]);

    const href = decodedAddress
        ? buildMailtoHref(decodedAddress, subject)
        : null;

    function handleFallbackActivation(event: MouseEvent<HTMLAnchorElement>) {
        if (href) {
            return;
        }

        event.preventDefault();
        const email = decodeProtectedEmail(emailParts);

        if (email) {
            setDecodedAddress(email);
            window.location.href = buildMailtoHref(email, subject);
        }
    }

    if (variant === 'inline') {
        return (
            <a
                href={href ?? '#contacto-correo'}
                onClick={handleFallbackActivation}
                aria-label={ariaLabel ?? 'Enviar correo electrónico a CODEXAL'}
                className={
                    className ??
                    'text-[#38BDF8] underline underline-offset-4 transition-colors duration-300 hover:text-[#F8FAFC]'
                }
            >
                {label ?? decodedAddress ?? 'Mostrar correo de contacto'}
            </a>
        );
    }

    return (
        <a
            href={href ?? '#contacto-correo'}
            onClick={handleFallbackActivation}
            aria-label={ariaLabel}
            className={className}
        >
            <span>{label ?? decodedAddress ?? 'ESCRÍBENOS POR CORREO'}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
            >
                <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="square"
                />
            </svg>
        </a>
    );
}
