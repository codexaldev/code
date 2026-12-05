import { Head, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { MainLayout } from '@/layouts/MainLayout';
import type { PublicCompanyConfig } from '@/types/company';

interface LegalPageProps {
    company: PublicCompanyConfig;
    title: string;
    description: string;
    children: ReactNode;
}

function formatLegalDate(isoDate: string): string {
    const match = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(isoDate.trim());

    if (!match) {
        return isoDate;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const months = [
        'enero',
        'febrero',
        'marzo',
        'abril',
        'mayo',
        'junio',
        'julio',
        'agosto',
        'septiembre',
        'octubre',
        'noviembre',
        'diciembre',
    ];
    const monthName = months[month - 1];

    if (!monthName) {
        return isoDate;
    }

    return `${monthName} de ${year}`;
}

export function LegalPage({
    company,
    title,
    description,
    children,
}: LegalPageProps) {
    const formattedDate = formatLegalDate(company.legal.updatedAt);

    return (
        <MainLayout company={company}>
            <Head title={title}>
                <meta
                    head-key="description"
                    name="description"
                    content={description}
                />
            </Head>

            <article className="bg-black pt-32 pb-24 sm:pt-36 sm:pb-32">
                <div className="mx-auto w-full max-w-3xl px-6 sm:px-10">
                    <div className="border-b border-white/10 pb-8">
                        <Link
                            href="/"
                            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#94A3B8] uppercase transition-colors duration-200 hover:text-[#F8FAFC]"
                        >
                            <span aria-hidden="true">←</span>
                            <span>Volver al inicio</span>
                        </Link>

                        <h1 className="mt-6 font-sans text-3xl leading-tight font-light tracking-[-0.02em] text-[#F8FAFC] sm:text-4xl">
                            {title}
                        </h1>

                        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-wider text-[#94A3B8]">
                            <div className="flex items-center gap-2">
                                <dt>Última actualización:</dt>
                                <dd className="text-[#F8FAFC]/90">
                                    {formattedDate}
                                </dd>
                            </div>
                            <div className="flex items-center gap-2">
                                <dt>Versión:</dt>
                                <dd className="text-[#F8FAFC]/90 tabular-nums">
                                    {company.legal.version}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="mt-10 space-y-10 font-sans text-[0.95rem] leading-[1.8] font-light text-[#F8FAFC]/85 sm:text-base sm:leading-[1.85]">
                        {children}
                    </div>
                </div>
            </article>
        </MainLayout>
    );
}
