import { Head } from '@inertiajs/react';
import { MainLayout } from '@/layouts/MainLayout';
import type { PublicCompanyConfig } from '@/types/company';

interface ServerErrorProps {
    company: PublicCompanyConfig;
    status?: number;
}

export default function ServerError({
    company,
    status = 500,
}: ServerErrorProps) {
    const isMaintenance = status === 503;
    const codeLabel = isMaintenance ? 'ERROR 503' : 'ERROR 500';
    const heading = isMaintenance
        ? 'SERVICIO NO DISPONIBLE'
        : 'ERROR INTERNO DEL SERVIDOR';
    const description = isMaintenance
        ? 'Estamos realizando tareas de mantenimiento temporal. Por favor, vuelve a intentarlo en unos minutos.'
        : 'Ocurrió un inconveniente inesperado al procesar tu solicitud. Intenta recargar o regresar al inicio.';

    return (
        <MainLayout company={company}>
            <Head title={codeLabel}>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <section
                aria-labelledby="server-error-heading"
                className="flex min-h-[calc(100svh-12rem)] items-center justify-center bg-black px-6 pt-32 pb-24 sm:px-10"
            >
                <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
                    <p className="font-mono text-xs tracking-[0.24em] text-[#38BDF8] uppercase">
                        {codeLabel}
                    </p>

                    <h1
                        id="server-error-heading"
                        className="mt-5 font-sans text-3xl leading-tight font-light tracking-[0.16em] text-[#F8FAFC] uppercase sm:text-4xl lg:text-5xl"
                    >
                        {heading}
                    </h1>

                    <p className="mt-6 max-w-md font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-base">
                        {description}
                    </p>

                    <div className="mt-10">
                        <a
                            href="/"
                            className="inline-flex min-h-[48px] items-center justify-center gap-3 border border-white/30 bg-black/60 px-7 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#F8FAFC] uppercase transition-[background-color,border-color,color] duration-300 hover:border-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-black focus-visible:border-[#38BDF8]"
                        >
                            <span>VOLVER AL INICIO</span>
                        </a>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
