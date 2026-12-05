import { Form, Link } from '@inertiajs/react';
import { useId } from 'react';
import { store } from '@/actions/App/Http/Controllers/ContactController';
import { resolvePrimaryCta } from '@/lib/contact';
import type { CompanyContact } from '@/types/company';

interface ClosingSectionProps {
    contact: CompanyContact;
}

const INPUT_CLASSES =
    'mt-2 block min-h-[48px] w-full rounded-lg border border-white/12 bg-black/70 px-4 py-3 font-sans text-sm font-light text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-[border-color,background-color,box-shadow] duration-200 hover:border-white/25 focus:border-[#38BDF8] focus:bg-black/90 focus:ring-2 focus:ring-[#38BDF8]/25 focus:outline-none';

export function ClosingSection({ contact }: ClosingSectionProps) {
    const primaryCta = resolvePrimaryCta(contact);
    const idPrefix = useId();
    const nameId = `${idPrefix}-name`;
    const emailId = `${idPrefix}-email`;
    const messageId = `${idPrefix}-message`;
    const privacyId = `${idPrefix}-privacy`;
    const honeypotId = `${idPrefix}-website`;

    return (
        <section
            id="closing"
            aria-labelledby="closing-heading"
            className="relative overflow-hidden border-t border-white/10 bg-transparent py-24 sm:py-32 lg:py-40"
        >
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Editorial left column */}
                    <div className="lg:col-span-5">
                        <h2
                            id="closing-heading"
                            className="font-sans text-3xl leading-[1.1] font-light tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.625rem]"
                        >
                            Hablemos de tu próximo proyecto
                        </h2>

                        <p className="mt-5 max-w-[44ch] font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem]">
                            Cuéntanos qué proceso necesitas ordenar, automatizar
                            o construir y evaluamos el enfoque técnico adecuado
                            para tu negocio.
                        </p>

                        {primaryCta.channel === 'whatsapp' && (
                            <div className="mt-8">
                                <a
                                    href={primaryCta.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg bg-[#F8FAFC] px-6 py-3 font-sans text-sm font-medium tracking-[-0.01em] text-[#05080F] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#38BDF8] focus-visible:outline-[#38BDF8]"
                                >
                                    <span>Escríbenos por WhatsApp</span>
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-0.5"
                                    >
                                        <path
                                            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                                            stroke="currentColor"
                                            strokeWidth="1.4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            </div>
                        )}

                        <div className="mt-10 border-t border-white/10 pt-6">
                            <p className="font-sans text-sm font-light text-[#94A3B8]">
                                Respuesta directa con propuesta técnica clara,
                                etapas definidas y presupuesto a medida.
                            </p>
                        </div>
                    </div>

                    {/* Architectural contact form */}
                    <div className="lg:col-span-7">
                        <Form
                            {...store.form()}
                            resetOnSuccess
                            options={{ preserveScroll: true }}
                            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060A12]/88 p-6 backdrop-blur-xl sm:p-8 lg:p-9"
                        >
                            {({ errors, processing, wasSuccessful }) => (
                                <>
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#38BDF8]/55 via-white/15 to-transparent"
                                    />

                                    <div className="space-y-6">
                                        {/* Anti-spam honeypot field */}
                                        <div
                                            className="sr-only"
                                            aria-hidden="true"
                                        >
                                            <label htmlFor={honeypotId}>
                                                Sitio web
                                            </label>
                                            <input
                                                id={honeypotId}
                                                type="text"
                                                name="website"
                                                tabIndex={-1}
                                                autoComplete="off"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor={nameId}
                                                    className="block font-sans text-sm font-normal text-[#CBD5E1]"
                                                >
                                                    Nombre
                                                </label>
                                                <input
                                                    id={nameId}
                                                    name="name"
                                                    type="text"
                                                    required
                                                    autoComplete="name"
                                                    placeholder="Tu nombre o empresa"
                                                    aria-invalid={
                                                        errors.name
                                                            ? 'true'
                                                            : undefined
                                                    }
                                                    aria-describedby={
                                                        errors.name
                                                            ? `${nameId}-error`
                                                            : undefined
                                                    }
                                                    className={INPUT_CLASSES}
                                                />
                                                {errors.name && (
                                                    <p
                                                        id={`${nameId}-error`}
                                                        className="mt-2 font-sans text-xs text-rose-400"
                                                    >
                                                        {errors.name}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor={emailId}
                                                    className="block font-sans text-sm font-normal text-[#CBD5E1]"
                                                >
                                                    Correo electrónico
                                                </label>
                                                <input
                                                    id={emailId}
                                                    name="email"
                                                    type="email"
                                                    required
                                                    autoComplete="email"
                                                    placeholder="nombre@empresa.com"
                                                    aria-invalid={
                                                        errors.email
                                                            ? 'true'
                                                            : undefined
                                                    }
                                                    aria-describedby={
                                                        errors.email
                                                            ? `${emailId}-error`
                                                            : undefined
                                                    }
                                                    className={INPUT_CLASSES}
                                                />
                                                {errors.email && (
                                                    <p
                                                        id={`${emailId}-error`}
                                                        className="mt-2 font-sans text-xs text-rose-400"
                                                    >
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={messageId}
                                                className="block font-sans text-sm font-normal text-[#CBD5E1]"
                                            >
                                                Mensaje
                                            </label>
                                            <textarea
                                                id={messageId}
                                                name="message"
                                                rows={4}
                                                required
                                                placeholder="Cuéntanos brevemente qué necesitas construir u optimizar."
                                                aria-invalid={
                                                    errors.message
                                                        ? 'true'
                                                        : undefined
                                                }
                                                aria-describedby={
                                                    errors.message
                                                        ? `${messageId}-error`
                                                        : undefined
                                                }
                                                className={`${INPUT_CLASSES} min-h-[124px] resize-y`}
                                            />
                                            {errors.message && (
                                                <p
                                                    id={`${messageId}-error`}
                                                    className="mt-2 font-sans text-xs text-rose-400"
                                                >
                                                    {errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={privacyId}
                                                className="flex min-h-[44px] cursor-pointer items-start gap-3 text-left"
                                            >
                                                <input
                                                    id={privacyId}
                                                    name="privacy_accepted"
                                                    type="checkbox"
                                                    value="1"
                                                    required
                                                    aria-invalid={
                                                        errors.privacy_accepted
                                                            ? 'true'
                                                            : undefined
                                                    }
                                                    aria-describedby={
                                                        errors.privacy_accepted
                                                            ? `${privacyId}-error`
                                                            : undefined
                                                    }
                                                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#38BDF8]"
                                                />
                                                <span className="font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                                    He leído y acepto la{' '}
                                                    <Link
                                                        href="/privacy-policy"
                                                        className="text-[#38BDF8] underline underline-offset-4 transition-colors duration-200 hover:text-[#F8FAFC]"
                                                    >
                                                        Política de privacidad
                                                    </Link>{' '}
                                                    para que CODEXAL atienda
                                                    esta consulta.
                                                </span>
                                            </label>
                                            {errors.privacy_accepted && (
                                                <p
                                                    id={`${privacyId}-error`}
                                                    className="mt-1 font-sans text-xs text-rose-400"
                                                >
                                                    {errors.privacy_accepted}
                                                </p>
                                            )}
                                        </div>

                                        <div className="pt-1">
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/[0.06] px-6 py-3 font-sans text-sm font-medium tracking-[-0.01em] text-[#F8FAFC] transition-[background-color,border-color,color,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-[#05080F] focus-visible:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                <span>
                                                    {processing
                                                        ? 'Enviando mensaje...'
                                                        : 'Enviar mensaje'}
                                                </span>
                                            </button>
                                        </div>

                                        {wasSuccessful && (
                                            <p
                                                role="status"
                                                aria-live="polite"
                                                className="rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-3 font-sans text-sm font-light text-[#F8FAFC]"
                                            >
                                                Gracias por escribirnos.
                                                Recibimos tu mensaje y te
                                                responderemos pronto.
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    );
}
