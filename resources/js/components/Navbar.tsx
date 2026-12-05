import { Link, usePage } from '@inertiajs/react';
import type { MouseEvent } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { buildWhatsAppUrl, decodeProtectedEmail } from '@/lib/contact';
import { cn } from '@/lib/utils';
import type { NavigationItem, PublicCompanyConfig } from '@/types/company';

interface NavbarProps {
    company: PublicCompanyConfig;
}

interface IndicatorPosition {
    left: number;
    width: number;
    visible: boolean;
}

const PRIMARY_NAV_ITEMS: readonly NavigationItem[] = [
    { id: 'home', href: '#home', label: 'INICIO' },
    { id: 'services', href: '#services', label: 'SERVICIOS' },
    { id: 'solutions', href: '#solutions', label: 'SOLUCIONES' },
    { id: 'projects', href: '#projects', label: 'PROYECTOS' },
    { id: 'about', href: '#about', label: 'NOSOTROS' },
] as const;

const TRACKED_SECTION_IDS: readonly string[] = PRIMARY_NAV_ITEMS.map(
    (item) => item.id,
);

const GMAIL_DEFAULT_SUBJECT = 'Consulta desde la web de CODEXAL';

function buildGmailComposeUrl(email: string): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(GMAIL_DEFAULT_SUBJECT)}`;
}

function resolveNavHref(item: NavigationItem, isHomePage: boolean): string {
    if (isHomePage) {
        return item.href;
    }

    return item.id === 'home' ? '/' : `/${item.href}`;
}

function BrandMark() {
    return (
        <>
            <img
                src="/images/codexal-official-logo.webp"
                alt="Logotipo oficial de CODEXAL"
                width={795}
                height={873}
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain mix-blend-screen sm:h-9 sm:w-9"
            />
            <span>CODEXAL</span>
        </>
    );
}

function InstagramIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 shrink-0"
        >
            <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
    );
}

function MailIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 shrink-0"
        >
            <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <path
                d="M4 7L12 13L20 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function WhatsAppIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 shrink-0"
        >
            <path
                d="M20.5 11.75C20.5 16.44 16.69 20.25 12 20.25C10.52 20.25 9.13 19.87 7.92 19.2L3.5 20.5L4.83 16.2C4.07 14.92 3.63 13.43 3.63 11.83C3.63 7.14 7.44 3.33 12.13 3.33C16.75 3.33 20.5 7.1 20.5 11.75Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M9.4 9.1C9.2 8.7 8.9 8.7 8.65 8.75C8.3 8.82 7.85 9.25 7.85 9.95C7.85 10.8 8.45 12.1 9.65 13.3C10.85 14.5 12.15 15.1 13 15.1C13.7 15.1 14.13 14.65 14.2 14.3C14.25 14.05 14.25 13.75 13.85 13.55L12.85 13.05C12.55 12.9 12.35 12.95 12.15 13.2L11.8 13.6C11.2 13.3 10.65 12.75 10.35 12.15L10.75 11.8C11 11.6 11.05 11.4 10.9 11.1L10.4 10.1L9.4 9.1Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function Navbar({ company }: NavbarProps) {
    const { url } = usePage();
    const isHomePage =
        url === '/' || url.startsWith('/?') || url.startsWith('/#');

    const activeSectionId = useActiveSection({
        sectionIds: TRACKED_SECTION_IDS,
        enabled: isHomePage,
        navbarHeight: 80,
    });

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [decodedEmail, setDecodedEmail] = useState<string | null>(null);
    const [indicator, setIndicator] = useState<IndicatorPosition>({
        left: 0,
        width: 0,
        visible: false,
    });

    const desktopLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>(
        {},
    );
    const mobileDialogRef = useRef<HTMLDialogElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const mobileDialogId = useId();

    const instagramUrl = company.social.instagram;
    const emailParts = company.contact.emailParts;
    const whatsappUrl = buildWhatsAppUrl(
        company.contact.whatsapp,
        company.contact.whatsappMessage,
    );
    const hasQuickChannels = Boolean(instagramUrl || emailParts || whatsappUrl);

    useEffect(() => {
        if (!emailParts) {
            setDecodedEmail(null);

            return;
        }

        const resolved = decodeProtectedEmail(emailParts);
        setDecodedEmail(resolved);
    }, [emailParts]);

    useEffect(() => {
        function syncScrollState() {
            setIsScrolled(window.scrollY > 24);
        }

        syncScrollState();
        window.addEventListener('scroll', syncScrollState, { passive: true });

        return () => {
            window.removeEventListener('scroll', syncScrollState);
        };
    }, []);

    const measureActiveIndicator = useCallback(() => {
        if (!isHomePage || !activeSectionId) {
            setIndicator((previous) =>
                previous.visible ? { ...previous, visible: false } : previous,
            );

            return;
        }

        const activeLink = desktopLinkRefs.current[activeSectionId];

        if (!activeLink || activeLink.offsetWidth === 0) {
            setIndicator((previous) =>
                previous.visible ? { ...previous, visible: false } : previous,
            );

            return;
        }

        const nextLeft = activeLink.offsetLeft;
        const nextWidth = activeLink.offsetWidth;

        setIndicator((previous) => {
            if (
                previous.visible &&
                previous.left === nextLeft &&
                previous.width === nextWidth
            ) {
                return previous;
            }

            return {
                left: nextLeft,
                width: nextWidth,
                visible: true,
            };
        });
    }, [activeSectionId, isHomePage]);

    useEffect(() => {
        measureActiveIndicator();
        window.addEventListener('resize', measureActiveIndicator, {
            passive: true,
        });

        let isCancelled = false;

        if ('fonts' in document) {
            void document.fonts.ready.then(() => {
                if (!isCancelled) {
                    measureActiveIndicator();
                }
            });
        }

        return () => {
            isCancelled = true;
            window.removeEventListener('resize', measureActiveIndicator);
        };
    }, [measureActiveIndicator]);

    useEffect(() => {
        const dialog = mobileDialogRef.current;

        if (!dialog) {
            return;
        }

        function handleDialogClose() {
            setIsMobileOpen(false);
        }

        dialog.addEventListener('close', handleDialogClose);

        return () => {
            dialog.removeEventListener('close', handleDialogClose);
        };
    }, []);

    useEffect(() => {
        const desktopMediaQuery = window.matchMedia('(min-width: 768px)');

        function handleViewportChange(event: MediaQueryListEvent) {
            const dialog = mobileDialogRef.current;

            if (event.matches && dialog?.open) {
                dialog.close();
            }
        }

        desktopMediaQuery.addEventListener('change', handleViewportChange);

        return () => {
            desktopMediaQuery.removeEventListener(
                'change',
                handleViewportChange,
            );
        };
    }, []);

    function openMobileMenu() {
        const dialog = mobileDialogRef.current;

        if (!dialog || dialog.open) {
            return;
        }

        dialog.showModal();
        setIsMobileOpen(true);
        closeButtonRef.current?.focus();
    }

    function closeMobileMenu() {
        const dialog = mobileDialogRef.current;

        if (dialog?.open) {
            dialog.close();
        }
    }

    function handleEmailActivation(event: MouseEvent<HTMLAnchorElement>) {
        if (decodedEmail || !emailParts) {
            return;
        }

        event.preventDefault();
        const resolved = decodeProtectedEmail(emailParts);

        if (resolved) {
            setDecodedEmail(resolved);
            window.open(
                buildGmailComposeUrl(resolved),
                '_blank',
                'noopener,noreferrer',
            );
        }
    }

    const gmailHref = decodedEmail
        ? buildGmailComposeUrl(decodedEmail)
        : '#contacto-gmail';

    return (
        <>
            <header
                className={cn(
                    'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
                    isScrolled || !isHomePage
                        ? 'border-white/10 bg-black/80 backdrop-blur-md'
                        : 'border-transparent bg-transparent',
                )}
            >
                <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
                    {isHomePage ? (
                        <a
                            href="#home"
                            aria-label="CODEXAL, ir al inicio"
                            className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-lg font-light tracking-[0.26em] text-[#F8FAFC] uppercase transition-colors duration-300 hover:text-[#38BDF8] sm:gap-3 sm:text-xl"
                        >
                            <BrandMark />
                        </a>
                    ) : (
                        <Link
                            href="/"
                            aria-label="CODEXAL, ir al inicio"
                            className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-lg font-light tracking-[0.26em] text-[#F8FAFC] uppercase transition-colors duration-300 hover:text-[#38BDF8] sm:gap-3 sm:text-xl"
                        >
                            <BrandMark />
                        </Link>
                    )}

                    <div className="hidden items-center gap-5 md:flex lg:gap-7">
                        <nav aria-label="Principal" className="relative">
                            <ul className="flex items-center gap-5 lg:gap-8">
                                {PRIMARY_NAV_ITEMS.map((item) => {
                                    const isActive =
                                        isHomePage &&
                                        activeSectionId === item.id;
                                    const href = resolveNavHref(
                                        item,
                                        isHomePage,
                                    );
                                    const linkClasses = cn(
                                        'inline-flex min-h-[44px] items-center font-mono text-xs tracking-wider uppercase transition-colors duration-300',
                                        isActive
                                            ? 'text-[#F8FAFC]'
                                            : 'text-[#94A3B8] hover:text-[#F8FAFC]',
                                    );

                                    return (
                                        <li key={item.id}>
                                            {isHomePage ? (
                                                <a
                                                    ref={(element) => {
                                                        desktopLinkRefs.current[
                                                            item.id
                                                        ] = element;
                                                    }}
                                                    href={href}
                                                    aria-current={
                                                        isActive
                                                            ? 'location'
                                                            : undefined
                                                    }
                                                    className={linkClasses}
                                                >
                                                    {item.label}
                                                </a>
                                            ) : (
                                                <Link
                                                    href={href}
                                                    className={linkClasses}
                                                >
                                                    {item.label}
                                                </Link>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>

                            {isHomePage && (
                                <span
                                    aria-hidden="true"
                                    style={{
                                        left: `${indicator.left}px`,
                                        width: `${indicator.width}px`,
                                        opacity: indicator.visible ? 1 : 0,
                                    }}
                                    className="pointer-events-none absolute bottom-2 h-px bg-[#38BDF8] transition-all duration-300 ease-out motion-reduce:transition-none"
                                />
                            )}
                        </nav>

                        {hasQuickChannels && (
                            <div className="flex items-center gap-1 border-l border-white/15 pl-4 lg:gap-2 lg:pl-5">
                                {instagramUrl && (
                                    <a
                                        href={instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Instagram"
                                        aria-label="Instagram de CODEXAL"
                                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#94A3B8] transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <InstagramIcon />
                                    </a>
                                )}

                                {emailParts && (
                                    <a
                                        href={gmailHref}
                                        onClick={handleEmailActivation}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title={decodedEmail ?? 'Gmail'}
                                        aria-label="Enviar correo por Gmail a CODEXAL"
                                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#94A3B8] transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <MailIcon />
                                    </a>
                                )}

                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="WhatsApp"
                                        aria-label="Escribir a CODEXAL por WhatsApp"
                                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#94A3B8] transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <WhatsAppIcon />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={openMobileMenu}
                        aria-expanded={isMobileOpen}
                        aria-controls={mobileDialogId}
                        aria-label="Abrir menú de navegación"
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2.5 border border-white/15 bg-black/40 px-3.5 font-mono text-xs tracking-wider text-[#F8FAFC] uppercase backdrop-blur-sm transition-[background-color,border-color,color] duration-300 hover:border-white/40 hover:bg-white/10 md:hidden"
                    >
                        <span>MENÚ</span>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 18 12"
                            fill="none"
                            className="h-3 w-4 shrink-0"
                        >
                            <path
                                d="M0 1.5H18M0 10.5H18"
                                stroke="currentColor"
                                strokeWidth="1.25"
                            />
                        </svg>
                    </button>
                </div>
            </header>

            <dialog
                id={mobileDialogId}
                ref={mobileDialogRef}
                aria-label="Menú principal"
                className="mobile-nav-dialog"
            >
                <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-6 pb-10 sm:px-10">
                    <div className="flex h-20 items-center justify-between border-b border-white/10">
                        {isHomePage ? (
                            <a
                                href="#home"
                                onClick={closeMobileMenu}
                                aria-label="CODEXAL, ir al inicio"
                                className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-lg font-light tracking-[0.26em] text-[#F8FAFC] uppercase"
                            >
                                <BrandMark />
                            </a>
                        ) : (
                            <Link
                                href="/"
                                onClick={closeMobileMenu}
                                aria-label="CODEXAL, ir al inicio"
                                className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-lg font-light tracking-[0.26em] text-[#F8FAFC] uppercase"
                            >
                                <BrandMark />
                            </Link>
                        )}

                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={closeMobileMenu}
                            aria-label="Cerrar menú de navegación"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-white/20 px-3.5 font-mono text-xs tracking-wider text-[#F8FAFC] uppercase transition-[background-color,border-color,color] duration-300 hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black"
                        >
                            <span>CERRAR</span>
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 14 14"
                                fill="none"
                                className="h-3.5 w-3.5 shrink-0"
                            >
                                <path
                                    d="M1 1L13 13M13 1L1 13"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                />
                            </svg>
                        </button>
                    </div>

                    <nav
                        aria-label="Navegación móvil"
                        className="flex flex-1 flex-col justify-center"
                    >
                        <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                            {PRIMARY_NAV_ITEMS.map((item) => {
                                const isActive =
                                    isHomePage && activeSectionId === item.id;
                                const href = resolveNavHref(item, isHomePage);
                                const mobileLinkClasses = cn(
                                    'flex min-h-[56px] items-center justify-between py-4 font-mono text-sm tracking-[0.18em] uppercase transition-colors duration-300',
                                    isActive
                                        ? 'text-[#38BDF8]'
                                        : 'text-[#F8FAFC] hover:text-[#38BDF8]',
                                );

                                return (
                                    <li key={item.id}>
                                        {isHomePage ? (
                                            <a
                                                href={href}
                                                onClick={closeMobileMenu}
                                                aria-current={
                                                    isActive
                                                        ? 'location'
                                                        : undefined
                                                }
                                                className={mobileLinkClasses}
                                            >
                                                <span>{item.label}</span>
                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        'h-px w-6 transition-colors duration-300 motion-reduce:transition-none',
                                                        isActive
                                                            ? 'bg-[#38BDF8]'
                                                            : 'bg-white/20',
                                                    )}
                                                />
                                            </a>
                                        ) : (
                                            <Link
                                                href={href}
                                                onClick={closeMobileMenu}
                                                className={mobileLinkClasses}
                                            >
                                                <span>{item.label}</span>
                                                <span
                                                    aria-hidden="true"
                                                    className="h-px w-6 bg-white/20 transition-colors duration-300"
                                                />
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        {hasQuickChannels && (
                            <div className="mt-8 flex flex-wrap items-center gap-6">
                                {instagramUrl && (
                                    <a
                                        href={instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram de CODEXAL"
                                        className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-xs tracking-wider text-[#94A3B8] uppercase transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <InstagramIcon />
                                        <span>INSTAGRAM</span>
                                    </a>
                                )}

                                {emailParts && (
                                    <a
                                        href={gmailHref}
                                        onClick={handleEmailActivation}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Enviar correo por Gmail a CODEXAL"
                                        className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-xs tracking-wider text-[#94A3B8] uppercase transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <MailIcon />
                                        <span>GMAIL</span>
                                    </a>
                                )}

                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Escribir a CODEXAL por WhatsApp"
                                        className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-xs tracking-wider text-[#94A3B8] uppercase transition-colors duration-300 hover:text-[#38BDF8]"
                                    >
                                        <WhatsAppIcon />
                                        <span>WHATSAPP</span>
                                    </a>
                                )}
                            </div>
                        )}
                    </nav>
                </div>
            </dialog>
        </>
    );
}
