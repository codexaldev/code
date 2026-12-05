import { useCookieConsent } from '@/contexts/CookieConsentContext';
import { LegalPage } from '@/layouts/LegalPage';
import type {
    CookieRuntimeMetadata,
    PublicCompanyConfig,
} from '@/types/company';

interface CookiePolicyProps {
    company: PublicCompanyConfig;
    cookieMetadata?: CookieRuntimeMetadata;
}

interface CookiePurposeItem {
    id: string;
    purpose: string;
}

const ESSENTIAL_COOKIE_PURPOSES: readonly CookiePurposeItem[] = [
    {
        id: 'session-state',
        purpose:
            'Mantener el estado técnico de la sesión durante la navegación para garantizar el correcto funcionamiento del sitio.',
    },
    {
        id: 'request-protection',
        purpose:
            'Proteger las solicitudes del sitio frente a accesos indebidos y ataques de falsificación entre sitios.',
    },
] as const;

const OPTIONAL_COOKIE_PURPOSES: readonly CookiePurposeItem[] = [
    {
        id: 'consent-preferences',
        purpose:
            'Recordar localmente en tu navegador tu preferencia respecto al uso de cookies opcionales.',
    },
    {
        id: 'aggregated-analytics',
        purpose:
            'Obtener estadísticas agregadas de navegación para mejorar el sitio, activándose únicamente si otorgas tu consentimiento previo.',
    },
] as const;

function CookiePolicyContent({ company }: { company: PublicCompanyConfig }) {
    const { isEnabled, hasAnalyticsConsent, consent, openSettings } =
        useCookieConsent();

    const cookiePurposes: readonly CookiePurposeItem[] = isEnabled
        ? [...ESSENTIAL_COOKIE_PURPOSES, ...OPTIONAL_COOKIE_PURPOSES]
        : ESSENTIAL_COOKIE_PURPOSES;

    return (
        <>
            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    1. ¿Qué son las cookies?
                </h2>
                <p>
                    Las cookies son pequeños archivos de texto que el navegador
                    almacena al visitar un sitio web para garantizar su
                    funcionamiento técnico, la seguridad de la sesión y, cuando
                    el usuario lo autoriza expresamente, obtener métricas
                    agregadas de navegación.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    2. Estado actual de cookies analíticas
                </h2>
                {isEnabled ? (
                    <div className="space-y-4 rounded-xl border border-white/10 bg-[#060A12] p-5">
                        <p className="text-sm text-[#F8FAFC]/90">
                            Este sitio dispone de medición opcional mediante
                            Google Analytics 4 bajo consentimiento previo.
                            Estado actual en tu navegador:{' '}
                            <strong className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
                                {consent === null
                                    ? 'PENDIENTE DE DECISIÓN (ANALÍTICA BLOQUEADA)'
                                    : hasAnalyticsConsent
                                      ? 'ANALÍTICA ACEPTADA'
                                      : 'ANALÍTICA RECHAZADA'}
                            </strong>
                            .
                        </p>
                        <button
                            type="button"
                            onClick={openSettings}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 font-sans text-sm font-medium text-[#F8FAFC] transition-[background-color,border-color,color] duration-200 hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-[#05080F]"
                        >
                            Configurar o retirar consentimiento
                        </button>
                    </div>
                ) : (
                    <p>
                        Actualmente este sitio{' '}
                        <strong>
                            no utiliza cookies analíticas, publicitarias ni de
                            seguimiento de terceros
                        </strong>
                        . Únicamente se emplean las cookies técnicas esenciales
                        necesarias para la seguridad y funcionamiento del sitio
                        web.
                    </p>
                )}
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    3. Cookies utilizadas en este sitio
                </h2>
                <ul className="divide-y divide-white/10 border-y border-white/10">
                    {cookiePurposes.map((item) => (
                        <li
                            key={item.id}
                            className="flex items-start gap-4 py-4 sm:py-5"
                        >
                            <span
                                aria-hidden="true"
                                className="mt-2.5 h-0.5 w-4 shrink-0 rounded-full bg-[#38BDF8]/80"
                            />
                            <p className="font-sans text-[0.95rem] leading-relaxed font-light text-[#E2E8F0] sm:text-base">
                                {item.purpose}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    4. Cómo cambiar o retirar tu consentimiento
                </h2>
                <p>
                    {isEnabled
                        ? 'Puedes modificar o retirar tu consentimiento en cualquier momento desde el enlace «Configurar cookies» en el pie de página o mediante el botón superior. Al desactivar la analítica, detenemos la ejecución de Google Analytics y eliminamos activamente las cookies _ga* almacenadas en tu navegador.'
                        : 'Al no existir cookies opcionales activas en este momento, no se requiere gestión de consentimiento. Si en el futuro se habilitara analítica, se solicitaría tu autorización previa mediante un aviso claro antes de cargar cualquier script.'}
                </p>
                <p>
                    Adicionalmente, puedes bloquear o eliminar cookies en
                    cualquier momento desde la configuración de privacidad de tu
                    navegador (Chrome, Firefox, Edge o Safari). Ten en cuenta
                    que deshabilitar las cookies técnicas esenciales puede
                    afectar el correcto funcionamiento de la sesión o de la
                    protección CSRF.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    5. Vigencia y actualizaciones
                </h2>
                <p>
                    Si cambia la versión de esta política (actualmente{' '}
                    <code className="font-mono text-xs text-[#F8FAFC]">
                        {company.legal.version}
                    </code>
                    ) o transcurren más de 6 meses desde tu elección, volveremos
                    a solicitar tu preferencia cuando existan cookies opcionales
                    habilitadas.
                </p>
            </section>
        </>
    );
}

export default function CookiePolicy({ company }: CookiePolicyProps) {
    return (
        <LegalPage
            company={company}
            title="Política de cookies"
            description="Detalle transparente de las cookies utilizadas en el sitio web de CODEXAL y cómo gestionar tu consentimiento."
        >
            <CookiePolicyContent company={company} />
        </LegalPage>
    );
}
