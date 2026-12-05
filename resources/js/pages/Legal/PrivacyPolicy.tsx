import { Link } from '@inertiajs/react';
import { ProtectedEmail } from '@/components/ProtectedEmail';
import { LegalPage } from '@/layouts/LegalPage';
import { buildWhatsAppUrl, formatWhatsAppNumber } from '@/lib/contact';
import type { PublicCompanyConfig } from '@/types/company';

interface PrivacyPolicyProps {
    company: PublicCompanyConfig;
}

export default function PrivacyPolicy({ company }: PrivacyPolicyProps) {
    const hasAnalytics = Boolean(company.analyticsId);
    const countryName =
        company.legal.country === 'PE'
            ? 'República del Perú'
            : company.legal.country;
    const whatsappDisplay = formatWhatsAppNumber(company.contact.whatsapp);
    const whatsappHref = buildWhatsAppUrl(
        company.contact.whatsapp,
        'Hola CODEXAL, tengo una consulta sobre su Política de privacidad.',
    );

    return (
        <LegalPage
            company={company}
            title="Política de privacidad"
            description="Tratamiento de datos personales en CODEXAL bajo el marco normativo de Perú (Ley N.° 29733 y D.S. N.° 016-2024-JUS)."
        >
            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    1. Responsable del tratamiento y contacto
                </h2>
                <p>
                    El responsable del tratamiento de los datos personales
                    recopilados a través de este sitio web es{' '}
                    {company.legal.name ? (
                        <>
                            <strong>{company.legal.name}</strong>, bajo la marca
                            comercial <strong>CODEXAL</strong>
                        </>
                    ) : (
                        <strong>CODEXAL</strong>
                    )}
                    {company.legal.taxId ? ` (RUC ${company.legal.taxId})` : ''}
                    {company.legal.address
                        ? `, con domicilio en ${company.legal.address}, ${countryName}`
                        : `, con operaciones en la ${countryName}`}
                    .
                </p>
                <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                            Marca comercial
                        </dt>
                        <dd className="text-[#F8FAFC] sm:col-span-2">
                            {company.legal.name
                                ? `${company.legal.name} (CODEXAL)`
                                : 'CODEXAL'}
                        </dd>
                    </div>
                    {company.legal.taxId && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                            <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                                RUC
                            </dt>
                            <dd className="text-[#F8FAFC] sm:col-span-2">
                                {company.legal.taxId}
                            </dd>
                        </div>
                    )}
                    {company.legal.address && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                            <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                                Domicilio
                            </dt>
                            <dd className="text-[#F8FAFC] sm:col-span-2">
                                {company.legal.address}
                            </dd>
                        </div>
                    )}
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                            Jurisdicción
                        </dt>
                        <dd className="text-[#F8FAFC] sm:col-span-2">
                            {countryName}
                        </dd>
                    </div>
                    {company.contact.emailParts && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                            <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                                Correo oficial
                            </dt>
                            <dd className="text-[#F8FAFC] sm:col-span-2">
                                <ProtectedEmail
                                    emailParts={company.contact.emailParts}
                                    variant="inline"
                                />
                            </dd>
                        </div>
                    )}
                    {whatsappDisplay && whatsappHref && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                            <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                                WhatsApp de atención
                            </dt>
                            <dd className="text-[#F8FAFC] sm:col-span-2">
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#38BDF8] underline underline-offset-4 transition-colors duration-200 hover:text-[#F8FAFC]"
                                >
                                    {whatsappDisplay}
                                </a>
                            </dd>
                        </div>
                    )}
                </dl>
                <p>
                    Para consultas sobre privacidad o ejercicio de derechos
                    ARCO, puedes comunicarte directamente mediante nuestros
                    canales oficiales indicados arriba.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    2. Datos que recopilamos y finalidad
                </h2>
                <p>
                    CODEXAL aplica un principio estricto de minimización de
                    datos. Este sitio web no crea cuentas de usuario, no procesa
                    pagos en línea ni comercializa bases de datos con terceros.
                </p>
                <p>
                    Únicamente tratamos los datos personales estrictamente
                    necesarios en los siguientes casos:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        <strong>Formulario de contacto del sitio web:</strong>{' '}
                        el nombre o empresa, correo electrónico y mensaje que
                        decidas enviarnos voluntariamente para solicitar
                        información, asesoría técnica o una cotización de
                        proyecto.
                    </li>
                    <li>
                        <strong>
                            Canales directos (WhatsApp y correo electrónico):
                        </strong>{' '}
                        los datos de contacto y consultas que nos remitas
                        voluntariamente a través de nuestros canales oficiales
                        de atención.
                    </li>
                    <li>
                        <strong>Analítica web opcional:</strong> métricas
                        agregadas de navegación únicamente cuando la analítica
                        esté habilitada y otorgues tu consentimiento expreso
                        previo.
                    </li>
                </ul>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    3. Marco normativo y base legal
                </h2>
                <p>
                    Esta política se rige por la{' '}
                    <strong>
                        Ley N.° 29733, Ley de Protección de Datos Personales
                    </strong>
                    , y su{' '}
                    <strong>
                        Reglamento aprobado mediante Decreto Supremo N.°
                        016-2024-JUS
                    </strong>{' '}
                    de la República del Perú.
                </p>
                <p>
                    La base legal para atender consultas enviadas mediante el
                    formulario web o canales directos, así como para el uso de
                    cookies analíticas opcionales, es el consentimiento previo,
                    informado, expreso e inequívoco del titular de los datos.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    4. Conservación de datos
                </h2>
                <p>
                    Las consultas recibidas a través del formulario de contacto,
                    WhatsApp o correo electrónico se conservan únicamente
                    durante el tiempo necesario para responder tu solicitud,
                    preparar propuestas técnicas o cumplir obligaciones legales
                    vigentes.
                </p>
                <p>
                    No almacenamos registros de direcciones IP ni historiales de
                    consentimiento en nuestros servidores. Cuando la analítica
                    está activa, tu preferencia se guarda localmente en tu
                    navegador mediante la cookie{' '}
                    <code className="font-mono text-xs text-[#F8FAFC]">
                        codexal_consent
                    </code>{' '}
                    por un máximo de 6 meses.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    5. Transferencias y servicios de terceros
                </h2>
                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        <strong>WhatsApp (Meta Platforms):</strong> al iniciar
                        una conversación voluntaria mediante nuestros botones o
                        enlaces de WhatsApp, abandonarás este sitio web y tus
                        mensajes se regirán por los términos y políticas de
                        privacidad de WhatsApp / Meta.
                    </li>
                    <li>
                        <strong>Google Analytics 4 (Google LLC):</strong>{' '}
                        {hasAnalytics
                            ? 'únicamente si aceptas las cookies analíticas en el aviso o configuración de preferencias, se cargará Google Analytics 4 con anonimización de IP y señales publicitarias desactivadas, lo cual puede implicar flujo transfronterizo de datos estadísticos hacia servidores de Google.'
                            : 'actualmente este sitio no utiliza herramientas de analítica de terceros, por lo que no realiza transferencias de datos de navegación a Google.'}
                    </li>
                </ul>
                <p>
                    Puedes consultar el detalle completo de cookies en nuestra{' '}
                    <Link
                        href="/cookie-policy"
                        className="text-[#38BDF8] underline underline-offset-4 transition-colors duration-200 hover:text-[#F8FAFC]"
                    >
                        Política de cookies
                    </Link>
                    .
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    6. Medidas de seguridad
                </h2>
                <p>
                    CODEXAL aplica medidas técnicas y organizativas orientadas a
                    proteger la integridad del sitio y los canales de
                    comunicación, incluyendo cifrado en tránsito mediante
                    HTTPS/TLS, protección frente a solicitudes no autorizadas
                    (CSRF), protección del correo de contacto frente a
                    recolección automatizada y minimización de datos tratados.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    7. Derechos ARCO y reclamos ante la ANPD
                </h2>
                <p>
                    Como titular de datos personales, tienes derecho a solicitar
                    el{' '}
                    <strong>
                        Acceso, Rectificación, Cancelación y Oposición
                    </strong>{' '}
                    (derechos ARCO), así como a revocar en cualquier momento el
                    consentimiento otorgado, escribiendo a los canales de
                    contacto indicados en la sección 1.
                </p>
                <p>
                    Si consideras que tu solicitud no ha sido atendida conforme
                    a la normativa peruana, tienes derecho a presentar una
                    reclamación ante la{' '}
                    <strong>
                        Autoridad Nacional de Protección de Datos Personales
                        (ANPD)
                    </strong>{' '}
                    del Ministerio de Justicia y Derechos Humanos del Perú.
                </p>
            </section>
        </LegalPage>
    );
}
