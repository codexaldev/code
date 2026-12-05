import { Link } from '@inertiajs/react';
import { useEffect, useId, useRef, useState } from 'react';
import { useCookieConsent } from '@/contexts/CookieConsentContext';

const EQUAL_DECISION_BUTTON_CLASSES =
    'inline-flex min-h-[44px] flex-1 items-center justify-center border border-white/30 bg-black/60 px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase transition-[background-color,border-color,color] duration-300 hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black focus-visible:border-[#38BDF8] sm:flex-none sm:min-w-[132px]';

export function CookieConsent() {
    const {
        isEnabled,
        consent,
        isBannerVisible,
        isSettingsOpen,
        acceptAll,
        rejectAll,
        saveSettings,
        openSettings,
        closeSettings,
    } = useCookieConsent();

    const [draftAnalytics, setDraftAnalytics] = useState(false);
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const titleId = useId();
    const analyticsCheckboxId = useId();

    useEffect(() => {
        if (isSettingsOpen) {
            setDraftAnalytics(consent?.choices.analytics ?? false);
        }
    }, [isSettingsOpen, consent]);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        if (isSettingsOpen && !dialog.open) {
            dialog.showModal();
            dialog.scrollTop = 0;
        } else if (!isSettingsOpen && dialog.open) {
            dialog.close();
        }
    }, [isSettingsOpen]);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        const handleClose = () => {
            closeSettings();
        };

        dialog.addEventListener('close', handleClose);

        return () => {
            dialog.removeEventListener('close', handleClose);
        };
    }, [closeSettings]);

    if (!isEnabled) {
        return null;
    }

    return (
        <>
            {isBannerVisible && (
                <aside
                    aria-label="Preferencias de cookies"
                    className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#060A12]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md"
                >
                    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                        <div className="max-w-2xl">
                            <p className="font-sans text-sm leading-relaxed font-light text-[#F8FAFC]/90">
                                Utilizamos cookies técnicas esenciales y, solo
                                si nos das tu consentimiento expreso, cookies de
                                analítica para medir el uso del sitio. Puedes
                                consultar el detalle en nuestra{' '}
                                <Link
                                    href="/cookie-policy"
                                    className="text-[#38BDF8] underline underline-offset-4 transition-colors duration-300 hover:text-[#F8FAFC]"
                                >
                                    Política de cookies
                                </Link>
                                .
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={rejectAll}
                                className={EQUAL_DECISION_BUTTON_CLASSES}
                            >
                                RECHAZAR
                            </button>

                            <button
                                type="button"
                                onClick={acceptAll}
                                className={EQUAL_DECISION_BUTTON_CLASSES}
                            >
                                ACEPTAR
                            </button>

                            <button
                                type="button"
                                onClick={openSettings}
                                className="inline-flex min-h-[44px] items-center justify-center border border-white/15 px-4 py-2.5 font-mono text-xs tracking-wider text-[#94A3B8] uppercase transition-[border-color,color] duration-300 hover:border-white/40 hover:text-[#F8FAFC]"
                            >
                                CONFIGURAR
                            </button>
                        </div>
                    </div>
                </aside>
            )}

            <dialog
                ref={dialogRef}
                aria-labelledby={titleId}
                className="cookie-settings-dialog"
            >
                <div className="w-full max-w-lg border border-white/15 bg-[#060A12] p-6 text-[#F8FAFC] sm:p-8">
                    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                        <div>
                            <h1
                                id={titleId}
                                className="font-sans text-xl font-light tracking-[0.14em] text-[#F8FAFC] sm:text-2xl"
                            >
                                Configurar cookies
                            </h1>
                            <p className="mt-2 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                Elige qué cookies opcionales deseas permitir. Tu
                                elección se guarda localmente durante un máximo
                                de 6 meses y puedes cambiarla en cualquier
                                momento.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={closeSettings}
                            aria-label="Cerrar configuración de cookies"
                            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-white/15 font-mono text-xs text-[#94A3B8] transition-[border-color,color] duration-300 hover:border-white/40 hover:text-[#F8FAFC]"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="divide-y divide-white/10 py-2">
                        <div className="py-5">
                            <div className="flex items-center justify-between gap-4">
                                <span className="font-sans text-base font-normal text-[#F8FAFC]">
                                    Cookies técnicas y necesarias
                                </span>
                                <span className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
                                    SIEMPRE ACTIVAS
                                </span>
                            </div>
                            <p className="mt-2 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                Imprescindibles para la seguridad CSRF, la
                                sesión del sitio y recordar tu preferencia de
                                consentimiento.
                            </p>
                        </div>

                        <div className="py-5">
                            <label
                                htmlFor={analyticsCheckboxId}
                                className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4"
                            >
                                <span className="font-sans text-base font-normal text-[#F8FAFC]">
                                    Cookies de analítica (Google Analytics 4)
                                </span>
                                <input
                                    id={analyticsCheckboxId}
                                    type="checkbox"
                                    checked={draftAnalytics}
                                    onChange={(event) =>
                                        setDraftAnalytics(event.target.checked)
                                    }
                                    className="h-5 w-5 shrink-0 cursor-pointer accent-[#38BDF8]"
                                />
                            </label>
                            <p className="mt-2 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                Nos ayudan a comprender de forma agregada cómo
                                se navega en el sitio (con IP anonimizada y sin
                                señales de publicidad). No se activan hasta que
                                las aceptes expresamente.
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={rejectAll}
                                className={EQUAL_DECISION_BUTTON_CLASSES}
                            >
                                RECHAZAR
                            </button>
                            <button
                                type="button"
                                onClick={acceptAll}
                                className={EQUAL_DECISION_BUTTON_CLASSES}
                            >
                                ACEPTAR
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => saveSettings(draftAnalytics)}
                            className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#38BDF8]/60 bg-[#060A12] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase transition-[background-color,border-color,color] duration-300 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-black"
                        >
                            GUARDAR PREFERENCIAS
                        </button>

                        <div className="pt-1 text-center">
                            <Link
                                href="/cookie-policy"
                                onClick={closeSettings}
                                className="inline-flex min-h-[44px] items-center font-mono text-xs tracking-wider text-[#94A3B8] uppercase underline underline-offset-4 transition-colors duration-300 hover:text-[#F8FAFC]"
                            >
                                VER POLÍTICA DE COOKIES
                            </Link>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    );
}
