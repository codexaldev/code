interface DemoProject {
    id: string;
    title: string;
    summary: string;
}

interface AboutPillar {
    title: string;
    detail: string;
}

const DEMO_PROJECTS: readonly DemoProject[] = [
    {
        id: 'auto-shop-suite',
        title: 'Sistema operativo para taller mecánico',
        summary:
            'Órdenes de trabajo, historial por placa y control de repuestos en tiempo real.',
    },
    {
        id: 'commercial-management',
        title: 'Plataforma de gestión comercial',
        summary:
            'Panel de ventas, movimientos de inventario y permisos por rol de operación.',
    },
    {
        id: 'corporate-platform',
        title: 'Plataforma web corporativa',
        summary:
            'Arquitectura web minimalista optimizada para velocidad, accesibilidad y seguridad.',
    },
] as const;

const ABOUT_PILLARS: readonly AboutPillar[] = [
    {
        title: 'Arquitectura a medida',
        detail: 'Cada flujo responde a las reglas y etapas reales de tu operación, sin módulos forzados.',
    },
    {
        title: 'Rendimiento real',
        detail: 'Interfaces ágiles, consultas optimizadas y carga directa para el trabajo diario.',
    },
    {
        title: 'Seguridad preventiva',
        detail: 'Control de accesos por rol, respaldos periódicos y buenas prácticas desde el código base.',
    },
] as const;

export function ProjectsAboutSection() {
    return (
        <div className="bg-transparent">
            <section
                id="projects"
                aria-labelledby="projects-heading"
                className="scroll-mt-20 border-t border-white/10 py-24 sm:py-32 lg:py-40"
            >
                <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                        <div className="lg:col-span-5">
                            <h2
                                id="projects-heading"
                                className="font-sans text-3xl leading-[1.1] font-light tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.625rem]"
                            >
                                Proyectos demostrativos
                            </h2>
                        </div>

                        <p className="max-w-xl font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem] lg:col-span-7">
                            Casos construidos con estándares de producción para
                            mostrar arquitectura, velocidad y claridad
                            operativa.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-14">
                        {/* Visual frame on right on desktop to break symmetry from Services */}
                        <div className="lg:order-2 lg:col-span-6">
                            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#060A12]">
                                <img
                                    src="/images/foto-2.jpg"
                                    alt="Personaje de CODEXAL examinando el emblema hexagonal metálico sobre fondo oscuro"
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
                                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent"
                                />
                            </div>
                        </div>

                        <div className="lg:order-1 lg:col-span-6">
                            <ul className="divide-y divide-white/10 border-y border-white/10">
                                {DEMO_PROJECTS.map((project) => (
                                    <li
                                        key={project.id}
                                        className="group relative -mx-3 rounded-lg px-3 py-8 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.025] sm:-mx-4 sm:px-4 sm:py-9"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-y-8 left-0 w-0.5 rounded-full bg-[#38BDF8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                        />
                                        <div className="pl-2 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-1">
                                            <h3 className="font-sans text-lg leading-snug font-normal tracking-[-0.015em] text-[#F8FAFC] transition-colors duration-200 group-hover:text-[#38BDF8] sm:text-xl">
                                                {project.title}
                                            </h3>
                                            <p className="mt-2.5 max-w-[52ch] font-sans text-sm leading-relaxed font-light text-[#CBD5E1] sm:text-[0.9375rem]">
                                                {project.summary}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="about"
                aria-labelledby="about-heading"
                className="scroll-mt-20 border-t border-white/10 py-24 sm:py-32 lg:py-40"
            >
                <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
                        <div className="lg:col-span-5">
                            <h2
                                id="about-heading"
                                className="font-sans text-3xl leading-[1.1] font-light tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.625rem]"
                            >
                                Tecnología hecha a medida
                            </h2>
                        </div>

                        <p className="max-w-[56ch] font-sans text-base leading-relaxed font-light text-[#E2E8F0] sm:text-lg sm:leading-relaxed lg:col-span-7">
                            En CODEXAL creemos que la tecnología debe adaptarse
                            a las necesidades de cada negocio. Desarrollamos
                            soluciones digitales que optimizan procesos, mejoran
                            la gestión y fortalecen la presencia digital.
                        </p>
                    </div>

                    <ul className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:mt-16 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
                        {ABOUT_PILLARS.map((pillar, index) => (
                            <li
                                key={pillar.title}
                                className={
                                    index === 0
                                        ? 'md:pr-8'
                                        : index === 1
                                          ? 'md:px-8'
                                          : 'md:pl-8'
                                }
                            >
                                <span
                                    aria-hidden="true"
                                    className="block h-0.5 w-6 rounded-full bg-[#38BDF8]/80"
                                />
                                <h3 className="mt-4 font-sans text-lg font-normal tracking-[-0.015em] text-[#F8FAFC]">
                                    {pillar.title}
                                </h3>
                                <p className="mt-2 font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem]">
                                    {pillar.detail}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
