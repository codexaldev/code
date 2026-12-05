interface ServiceArea {
    id: string;
    title: string;
    summary: string;
}

const SERVICE_AREAS: readonly ServiceArea[] = [
    {
        id: 'business-management',
        title: 'Sistemas de gestión empresarial',
        summary:
            'Paneles administrativos, ventas, inventarios y control operativo.',
    },
    {
        id: 'web-development',
        title: 'Desarrollo web',
        summary:
            'Webs corporativas, landing pages, catálogos y tiendas virtuales.',
    },
    {
        id: 'custom-software',
        title: 'Desarrollo de software a medida',
        summary: 'Automatización, sistemas internos e integraciones.',
    },
    {
        id: 'optimization-maintenance',
        title: 'Optimización y mantenimiento',
        summary:
            'Bases de datos, rendimiento, actualizaciones y modernización.',
    },
    {
        id: 'web-security',
        title: 'Seguridad web y protección digital',
        summary: 'Auditorías, hardening, SSL, backups y protección de accesos.',
    },
] as const;

export function ServicesSection() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="scroll-mt-20 bg-transparent py-24 sm:py-32 lg:py-40"
        >
            <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <div className="lg:col-span-5">
                        <h2
                            id="services-heading"
                            className="font-sans text-3xl leading-[1.1] font-light tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.625rem]"
                        >
                            Servicios
                        </h2>
                    </div>

                    <p className="max-w-xl font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem] lg:col-span-7">
                        Ingeniería digital pensada para ordenar procesos,
                        agilizar la operación diaria y proteger la
                        infraestructura de tu negocio.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:sticky lg:top-28 lg:col-span-6">
                        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#060A12]">
                            <img
                                src="/images/foto-1.jpg"
                                alt="Personaje de CODEXAL sosteniendo el emblema hexagonal luminoso en entorno oscuro"
                                width={1280}
                                height={720}
                                loading="lazy"
                                decoding="async"
                                className="block aspect-video w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.02]"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#38BDF8]/50 via-white/15 to-transparent"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <ul className="divide-y divide-white/10 border-y border-white/10">
                            {SERVICE_AREAS.map((service) => (
                                <li
                                    key={service.id}
                                    className="group relative -mx-3 rounded-lg px-3 py-6 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.025] sm:-mx-4 sm:px-4 sm:py-7"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-y-6 left-0 w-0.5 rounded-full bg-[#38BDF8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                    />
                                    <div className="pl-2 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-1">
                                        <h3 className="font-sans text-lg leading-snug font-normal tracking-[-0.015em] text-[#F8FAFC] transition-colors duration-200 group-hover:text-[#38BDF8] sm:text-xl">
                                            {service.title}
                                        </h3>
                                        <p className="mt-2 max-w-[54ch] font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem]">
                                            {service.summary}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
