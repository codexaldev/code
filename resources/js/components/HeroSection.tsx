import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { decodeProtectedEmail, resolvePrimaryCta } from '@/lib/contact';
import type { CompanyContact } from '@/types/company';

interface HeroSectionProps {
    contact: CompanyContact;
}

const PRIMARY_CTA_CLASSES =
    'group inline-flex min-h-[48px] items-center justify-center gap-3 border border-white/30 bg-black/55 px-7 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-[#F8FAFC] uppercase backdrop-blur-sm transition-[background-color,border-color,color] duration-300 hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black focus-visible:border-[#38BDF8] sm:text-[0.8125rem]';

function buildGmailComposeUrl(email: string, subject: string): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
}

function CtaArrowIcon() {
    return (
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
    );
}

export function HeroSection({ contact }: HeroSectionProps) {
    const sectionRef = useRef<HTMLElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const primaryCta = resolvePrimaryCta(contact);
    const [decodedEmail, setDecodedEmail] = useState<string | null>(null);

    const emailParts =
        primaryCta.channel === 'email' ? primaryCta.emailParts : null;
    const emailSubject =
        primaryCta.channel === 'email' ? primaryCta.subject : '';

    useEffect(() => {
        if (!emailParts) {
            setDecodedEmail(null);

            return;
        }

        const resolved = decodeProtectedEmail(emailParts);
        setDecodedEmail(resolved);
    }, [emailParts]);

    useEffect(() => {
        const section = sectionRef.current;
        const video = videoRef.current;

        if (!section || !video) {
            return;
        }

        const reducedMotionQuery = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        );
        let isInViewport = true;

        function syncPlayback() {
            if (!video) {
                return;
            }

            if (
                reducedMotionQuery.matches ||
                document.hidden ||
                !isInViewport
            ) {
                video.pause();

                return;
            }

            void video.play().catch(() => {
                // Ignore browser autoplay rejection gracefully; poster remains visible.
            });
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                isInViewport = entry?.isIntersecting ?? false;
                syncPlayback();
            },
            { threshold: 0.15 },
        );

        observer.observe(section);
        syncPlayback();

        document.addEventListener('visibilitychange', syncPlayback);
        reducedMotionQuery.addEventListener('change', syncPlayback);

        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', syncPlayback);
            reducedMotionQuery.removeEventListener('change', syncPlayback);
        };
    }, []);

    function handleEmailCtaClick(event: MouseEvent<HTMLAnchorElement>) {
        if (decodedEmail || !emailParts) {
            return;
        }

        event.preventDefault();
        const resolved = decodeProtectedEmail(emailParts);

        if (resolved) {
            setDecodedEmail(resolved);
            window.open(
                buildGmailComposeUrl(resolved, emailSubject),
                '_blank',
                'noopener,noreferrer',
            );
        }
    }

    const gmailCtaHref = decodedEmail
        ? buildGmailComposeUrl(decodedEmail, emailSubject)
        : '#contacto-gmail';

    return (
        <section
            ref={sectionRef}
            id="home"
            aria-labelledby="hero-heading"
            className="relative flex h-svh min-h-[640px] w-full items-center overflow-hidden bg-black"
        >
            <video
                ref={videoRef}
                width={1920}
                height={1080}
                poster="/images/hero-poster.webp?v=2"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex={-1}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[74%_center] sm:object-[68%_center] lg:object-right"
            >
                <source src="/videos/hero-video.mp4?v=2" type="video/mp4" />
            </video>

            {/* Left-side editorial contrast scrim that leaves the right visual clear */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/75 via-45% to-transparent"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40 lg:bg-none"
            />
            {/* Seamless bottom dissolve into #000000 for the next section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/70 to-transparent sm:h-40"
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-28 sm:px-10 lg:px-12 lg:py-28">
                <div className="w-full max-w-xl lg:max-w-[50%]">
                    <h1
                        id="hero-heading"
                        className="max-w-xl font-sans text-[1.75rem] leading-[1.12] font-light tracking-[0.04em] text-[#F8FAFC] uppercase sm:text-4xl sm:leading-[1.12] lg:max-w-xl lg:text-[2.75rem] xl:text-[3.1rem]"
                    >
                        CONSTRUIMOS EL FUTURO DIGITAL DE TU NEGOCIO
                    </h1>

                    <p className="mt-6 max-w-lg font-sans text-base leading-relaxed font-normal text-[#CBD5E1] sm:mt-7 sm:text-lg">
                        Software a medida, infraestructura digital y tecnología
                        pensada para resolver necesidades reales
                    </p>

                    {primaryCta.channel === 'whatsapp' && (
                        <div className="mt-9 sm:mt-10">
                            <a
                                href={primaryCta.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Escribir a CODEXAL por WhatsApp"
                                className={PRIMARY_CTA_CLASSES}
                            >
                                <span>HABLEMOS DE TU PROYECTO</span>
                                <CtaArrowIcon />
                            </a>
                        </div>
                    )}

                    {primaryCta.channel === 'email' && (
                        <div className="mt-9 sm:mt-10">
                            <a
                                href={gmailCtaHref}
                                onClick={handleEmailCtaClick}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Hablemos de tu proyecto por Gmail"
                                className={PRIMARY_CTA_CLASSES}
                            >
                                <span>HABLEMOS DE TU PROYECTO</span>
                                <CtaArrowIcon />
                            </a>
                        </div>
                    )}
                </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-start px-6 sm:bottom-7 sm:justify-center sm:px-10">
                <a
                    href="#sequence"
                    className="group pointer-events-auto inline-flex min-h-[44px] flex-col items-start justify-center gap-2 pr-2 font-mono text-[0.75rem] tracking-[0.18em] text-[#94A3B8] uppercase transition-colors duration-300 hover:text-[#F8FAFC] sm:items-center sm:px-4 sm:tracking-[0.2em]"
                >
                    <span>DESLIZA PARA EXPLORAR</span>
                    <span
                        aria-hidden="true"
                        className="block h-5 w-px bg-gradient-to-b from-[#38BDF8] to-transparent transition-opacity duration-300 group-hover:opacity-100"
                    />
                </a>
            </div>
        </section>
    );
}
