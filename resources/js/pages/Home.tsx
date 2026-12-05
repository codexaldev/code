import { Head } from '@inertiajs/react';
import { ClosingSection } from '@/components/ClosingSection';
import { HeroSection } from '@/components/HeroSection';
import { ProjectsAboutSection } from '@/components/ProjectsAboutSection';
import { ScrollSequenceSection } from '@/components/ScrollSequenceSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SolutionsSection } from '@/components/SolutionsSection';
import { MainLayout } from '@/layouts/MainLayout';
import type { PublicCompanyConfig } from '@/types/company';

interface HomeProps {
    company: PublicCompanyConfig;
}

export default function Home({ company }: HomeProps) {
    return (
        <MainLayout company={company}>
            <Head title="Desarrollo de software">
                <meta
                    head-key="description"
                    name="description"
                    content="CODEXAL: desarrollo de software a medida, sistemas de gestión empresarial, desarrollo web, optimización y seguridad digital para negocios."
                />
            </Head>

            <HeroSection contact={company.contact} />

            <ScrollSequenceSection />

            <div className="relative bg-black">
                {/* Unified sticky CODEXAL watermark spanning from Services through Closing */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 select-none"
                >
                    <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
                        <img
                            src="/images/codexal-official-logo.webp"
                            alt=""
                            width={795}
                            height={873}
                            loading="lazy"
                            decoding="async"
                            className="pointer-events-none h-auto w-[min(70vw,640px)] object-contain opacity-[0.07] mix-blend-screen select-none"
                        />
                    </div>
                </div>

                <div className="relative z-10">
                    <ServicesSection />

                    <SolutionsSection contact={company.contact} />

                    <ProjectsAboutSection />

                    <ClosingSection contact={company.contact} />
                </div>
            </div>
        </MainLayout>
    );
}
