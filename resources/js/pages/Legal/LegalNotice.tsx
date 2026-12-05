import { ProtectedEmail } from '@/components/ProtectedEmail';
import { LegalPage } from '@/layouts/LegalPage';
import { buildWhatsAppUrl, formatWhatsAppNumber } from '@/lib/contact';
import type { PublicCompanyConfig } from '@/types/company';

interface LegalNoticeProps {
    company: PublicCompanyConfig;
}

export default function LegalNotice({ company }: LegalNoticeProps) {
    const countryName =
        company.legal.country === 'PE'
            ? 'República del Perú'
            : company.legal.country;
    const whatsappDisplay = formatWhatsAppNumber(company.contact.whatsapp);
    const whatsappHref = buildWhatsAppUrl(
        company.contact.whatsapp,
        company.contact.whatsappMessage,
    );

    return (
        <LegalPage
            company={company}
            title="Aviso legal"
            description="Información legal del titular del sitio web de CODEXAL, objeto informativo, propiedad intelectual y jurisdicción aplicable en Perú."
        >
            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    1. Datos del titular
                </h2>
                <p>
                    El presente sitio web corresponde a la presencia digital
                    corporativa de <strong>CODEXAL</strong>. Los datos
                    identificativos y canales oficiales de atención son los
                    siguientes:
                </p>
                <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-mono text-xs tracking-wider text-[#94A3B8]">
                            Marca comercial / Titular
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
                                Correo electrónico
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
                                WhatsApp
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
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    2. Objeto informativo
                </h2>
                <p>
                    Este sitio tiene carácter corporativo e informativo y
                    presenta los servicios tecnológicos de desarrollo de
                    software a medida, paneles administrativos, desarrollo web,
                    optimización y seguridad digital de CODEXAL, ofreciendo un
                    formulario de consultas y canales directos para solicitar
                    cotizaciones. No opera como tienda electrónica, no procesa
                    pagos en línea y no habilita registros ni cuentas de
                    usuario.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    3. Propiedad intelectual
                </h2>
                <p>
                    Los textos, diseños, código fuente, gráficos, animaciones,
                    identidad visual y el nombre CODEXAL están protegidos por la
                    normativa vigente de propiedad intelectual y derechos de
                    autor. Queda prohibida su reproducción, distribución o
                    modificación total o parcial sin autorización previa y por
                    escrito del titular.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    4. Responsabilidad
                </h2>
                <p>
                    CODEXAL procura mantener la información actualizada y la
                    disponibilidad continua del sitio, pero no garantiza la
                    ausencia absoluta de interrupciones técnicas, errores
                    temporales o fallos ajenos a su control directo.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    5. Enlaces externos
                </h2>
                <p>
                    El portal puede incluir enlaces hacia servicios de terceros
                    (como WhatsApp o perfiles corporativos en redes sociales).
                    CODEXAL no controla el contenido, disponibilidad ni
                    prácticas de privacidad de dichas plataformas externas.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    6. Ley aplicable y jurisdicción
                </h2>
                <p>
                    El presente Aviso legal se rige por las leyes de la
                    República del Perú. Cualquier controversia derivada del
                    acceso o uso de este sitio web se someterá a la competencia
                    de los jueces y tribunales peruanos que correspondan
                    conforme a ley.
                </p>
            </section>
        </LegalPage>
    );
}
