import { LegalPage } from '@/layouts/LegalPage';
import type { PublicCompanyConfig } from '@/types/company';

interface TermsProps {
    company: PublicCompanyConfig;
}

export default function Terms({ company }: TermsProps) {
    return (
        <LegalPage
            company={company}
            title="Términos y condiciones"
            description="Condiciones de acceso y uso del portal corporativo de CODEXAL conforme a la normativa aplicable en Perú."
        >
            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    1. Carácter informativo del sitio
                </h2>
                <p>
                    El sitio web de <strong>CODEXAL</strong> tiene finalidad
                    corporativa e informativa. A través de este portal no se
                    realizan ventas en línea, no se procesan pagos electrónicos
                    ni se perfeccionan contrataciones automáticas. Cualquier
                    servicio de desarrollo de software, diseño web, optimización
                    o seguridad se acuerda por separado mediante propuesta
                    técnica y contrato específico entre las partes.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    2. Uso permitido
                </h2>
                <p>
                    Al acceder y navegar en este sitio, te comprometes a
                    utilizarlo de forma lícita, sin interferir en su
                    funcionamiento técnico, sin intentar vulnerar sus medidas de
                    seguridad y sin extraer, copiar o reutilizar sus contenidos
                    con fines no autorizados.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    3. Propiedad intelectual y proyectos demostrativos
                </h2>
                <p>
                    Todo el contenido editorial, código, recursos gráficos,
                    videos y marcas exhibidas en este sitio pertenecen a CODEXAL
                    o cuentan con los derechos de uso correspondientes. Los
                    casos presentados en la sección de proyectos demostrativos
                    ilustran capacidades técnicas de referencia y no representan
                    marcas comerciales de terceros ni resultados garantizados.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    4. Enlaces a servicios de terceros
                </h2>
                <p>
                    Este sitio puede dirigirte a canales externos como WhatsApp
                    o redes sociales oficiales. El uso de dichas plataformas se
                    sujeta exclusivamente a los términos y políticas de sus
                    respectivos operadores, sin que CODEXAL asuma
                    responsabilidad por sus servicios o disponibilidad.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    5. Modificaciones
                </h2>
                <p>
                    CODEXAL podrá actualizar el contenido de este sitio web y
                    los presentes Términos y condiciones en cualquier momento.
                    Las modificaciones entrarán en vigor desde su publicación,
                    reflejando la nueva fecha de actualización y versión
                    vigente.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="font-sans text-xl font-normal tracking-[-0.015em] text-[#F8FAFC]">
                    6. Ley aplicable y jurisdicción
                </h2>
                <p>
                    Estos Términos y condiciones se rigen por la legislación de
                    la República del Perú, incluyendo el Código de Protección y
                    Defensa del Consumidor (Ley N.° 29571) y demás normas
                    civiles y comerciales aplicables. Cualquier controversia
                    será sometida a los órganos jurisdiccionales competentes del
                    Perú.
                </p>
            </section>
        </LegalPage>
    );
}
