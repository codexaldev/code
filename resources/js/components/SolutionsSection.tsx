import type { KeyboardEvent } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { SectorId } from '@/components/SectorDetailModal';
import { SectorDetailModal } from '@/components/SectorDetailModal';
import { cn } from '@/lib/utils';
import type { CompanyContact } from '@/types/company';

interface SolutionsSectionProps {
    contact: CompanyContact;
}

interface SectorSolution {
    id: SectorId;
    tabLabel: string;
    ariaLabel: string;
    title: string;
    focus: string;
    keywords: readonly [string, string, string];
    imageSrc: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    imagePositionClass: string;
    accentBarClass: string;
    accentAmbientGlow: string;
    accentButtonHoverClass: string;
}

const SECTOR_SOLUTIONS: readonly SectorSolution[] = [
    {
        id: 'veterinaries',
        tabLabel: 'Veterinarias',
        ariaLabel: 'Veterinarias',
        title: 'Clínicas y centros veterinarios',
        focus: 'Centraliza historiales clínicos, agenda de citas y control de vacunas en un entorno rápido y ordenado.',
        keywords: ['Historial clínico', 'Agenda de citas', 'Control de stock'],
        imageSrc: '/images/sector-veterinary.webp',
        imageAlt:
            'Panel de gestión para clínicas veterinarias con citas, pacientes activos e inventario clínico',
        imageWidth: 1672,
        imageHeight: 942,
        imagePositionClass: 'object-center',
        accentBarClass: 'bg-teal-400',
        accentAmbientGlow:
            'radial-gradient(ellipse 80% 70% at 0% 0%, rgba(45, 212, 191, 0.14), transparent 70%)',
        accentButtonHoverClass:
            'hover:border-teal-300/70 hover:bg-teal-300 hover:text-[#05080F] focus-visible:border-teal-300',
    },
    {
        id: 'auto-shops',
        tabLabel: 'Talleres mecánicos',
        ariaLabel: 'Talleres mecánicos',
        title: 'Talleres mecánicos y automotrices',
        focus: 'Organiza órdenes de trabajo, repuestos y estado de cada vehículo con seguimiento claro para tu equipo.',
        keywords: ['Órdenes de trabajo', 'Repuestos', 'Trazabilidad'],
        imageSrc: '/images/sector-auto-repair.webp',
        imageAlt:
            'Sistema administrativo para talleres mecánicos con seguimiento de clientes, vehículos y citas',
        imageWidth: 1672,
        imageHeight: 942,
        imagePositionClass: 'object-center',
        accentBarClass: 'bg-amber-400',
        accentAmbientGlow:
            'radial-gradient(ellipse 80% 70% at 0% 0%, rgba(245, 158, 11, 0.14), transparent 70%)',
        accentButtonHoverClass:
            'hover:border-amber-300/70 hover:bg-amber-300 hover:text-[#05080F] focus-visible:border-amber-300',
    },
    {
        id: 'retail',
        tabLabel: 'Comercios',
        ariaLabel: 'Comercios',
        title: 'Comercios y puntos de venta',
        focus: 'Sincroniza ventas, inventario y catálogo digital en una operación fluida sin planillas dispersas.',
        keywords: ['Inventario en vivo', 'Venta ágil', 'Reportes claros'],
        imageSrc: '/images/sector-retail.webp',
        imageAlt:
            'Plataforma digital para comercios y puntos de venta con control de ventas e inventario en vivo',
        imageWidth: 1672,
        imageHeight: 942,
        imagePositionClass: 'object-center',
        accentBarClass: 'bg-sky-400',
        accentAmbientGlow:
            'radial-gradient(ellipse 80% 70% at 0% 0%, rgba(56, 189, 248, 0.15), transparent 70%)',
        accentButtonHoverClass:
            'hover:border-sky-300/70 hover:bg-sky-300 hover:text-[#05080F] focus-visible:border-sky-300',
    },
    {
        id: 'services',
        tabLabel: 'Servicios',
        ariaLabel: 'Servicios',
        title: 'Empresas de servicios profesionales',
        focus: 'Estandariza cotizaciones, seguimiento de clientes y flujos internos desde una plataforma propia.',
        keywords: ['Gestión interna', 'Seguimiento', 'Automatización'],
        imageSrc: '/images/sector-services.webp',
        imageAlt:
            'Especialista presentando una plataforma web de servicios profesionales en una tableta',
        imageWidth: 1920,
        imageHeight: 1072,
        imagePositionClass: 'object-[center_22%]',
        accentBarClass: 'bg-indigo-400',
        accentAmbientGlow:
            'radial-gradient(ellipse 80% 70% at 0% 0%, rgba(129, 140, 248, 0.16), transparent 70%)',
        accentButtonHoverClass:
            'hover:border-indigo-300/70 hover:bg-indigo-300 hover:text-[#05080F] focus-visible:border-indigo-300',
    },
    {
        id: 'ventures',
        tabLabel: 'Emprendimientos',
        ariaLabel: 'Emprendimientos',
        title: 'Emprendimientos en crecimiento',
        focus: 'Lanza una base digital rápida, sólida y lista para escalar al ritmo real de tus operaciones.',
        keywords: ['Lanzamiento ágil', 'Escalabilidad', 'Seguridad base'],
        imageSrc: '/images/sector-startups.webp',
        imageAlt:
            'Mosaico visual de marcas comerciales representando la proyección de emprendimientos en crecimiento',
        imageWidth: 1672,
        imageHeight: 934,
        imagePositionClass: 'object-center',
        accentBarClass: 'bg-emerald-400',
        accentAmbientGlow:
            'radial-gradient(ellipse 80% 70% at 0% 0%, rgba(52, 211, 153, 0.14), transparent 70%)',
        accentButtonHoverClass:
            'hover:border-emerald-300/70 hover:bg-emerald-300 hover:text-[#05080F] focus-visible:border-emerald-300',
    },
] as const;

export function SolutionsSection({ contact }: SolutionsSectionProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [openSectorId, setOpenSectorId] = useState<SectorId | null>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
    const preloadedSourcesRef = useRef<Set<string>>(new Set());
    const idPrefix = useId();

    const preloadSectorImage = useCallback((imageSrc: string) => {
        if (
            typeof window === 'undefined' ||
            preloadedSourcesRef.current.has(imageSrc)
        ) {
            return;
        }

        preloadedSourcesRef.current.add(imageSrc);
        const image = new window.Image();
        image.decoding = 'async';
        image.src = imageSrc;
    }, []);

    useEffect(() => {
        for (const sector of SECTOR_SOLUTIONS) {
            preloadSectorImage(sector.imageSrc);
        }
    }, [preloadSectorImage]);

    useEffect(() => {
        const cleanups: Array<() => void> = [];

        panelRefs.current.forEach((panel, index) => {
            if (!panel) {
                return;
            }

            const handleBeforeMatch = () => {
                setActiveIndex(index);
            };

            panel.addEventListener('beforematch', handleBeforeMatch);
            cleanups.push(() => {
                panel.removeEventListener('beforematch', handleBeforeMatch);
            });
        });

        return () => {
            cleanups.forEach((cleanup) => cleanup());
        };
    }, []);

    function selectTab(index: number, moveFocus: boolean) {
        const normalized =
            (index + SECTOR_SOLUTIONS.length) % SECTOR_SOLUTIONS.length;
        setActiveIndex(normalized);

        const targetTab = tabRefs.current[normalized];

        if (targetTab) {
            targetTab.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
            });

            if (moveFocus) {
                targetTab.focus();
            }
        }
    }

    function handleTabKeyDown(
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) {
        switch (event.key) {
            case 'ArrowRight':
                event.preventDefault();
                selectTab(index + 1, true);
                break;
            case 'ArrowLeft':
                event.preventDefault();
                selectTab(index - 1, true);
                break;
            case 'Home':
                event.preventDefault();
                selectTab(0, true);
                break;
            case 'End':
                event.preventDefault();
                selectTab(SECTOR_SOLUTIONS.length - 1, true);
                break;
            default:
                break;
        }
    }

    const activeSector = SECTOR_SOLUTIONS[activeIndex];

    return (
        <section
            id="solutions"
            aria-labelledby="solutions-heading"
            className="scroll-mt-20 border-t border-white/10 bg-transparent py-24 sm:py-32 lg:py-40"
        >
            <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <div className="lg:col-span-5">
                        <h2
                            id="solutions-heading"
                            className="font-sans text-3xl leading-[1.1] font-light tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[2.625rem]"
                        >
                            Soluciones por sector
                        </h2>
                    </div>

                    <p className="max-w-xl font-sans text-sm leading-relaxed font-light text-[#94A3B8] sm:text-[0.9375rem] lg:col-span-7">
                        Explora los módulos, flujos diarios y especificaciones
                        de cada panel diseñado según la operación real de tu
                        rubro.
                    </p>
                </div>

                {/* Connected editorial sector tab rail */}
                <div
                    role="tablist"
                    aria-label="Soluciones por sector"
                    className="tablist-scroller mt-10 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-white/10 sm:flex-nowrap sm:gap-9 sm:overflow-x-auto lg:mt-14"
                >
                    {SECTOR_SOLUTIONS.map((sector, index) => {
                        const isSelected = index === activeIndex;
                        const tabId = `${idPrefix}-tab-${sector.id}`;

                        return (
                            <button
                                key={sector.id}
                                ref={(element) => {
                                    tabRefs.current[index] = element;
                                }}
                                id={tabId}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                tabIndex={isSelected ? 0 : -1}
                                onMouseEnter={() =>
                                    preloadSectorImage(sector.imageSrc)
                                }
                                onFocus={() =>
                                    preloadSectorImage(sector.imageSrc)
                                }
                                onClick={() => selectTab(index, false)}
                                onKeyDown={(event) =>
                                    handleTabKeyDown(event, index)
                                }
                                className={cn(
                                    'relative inline-flex min-h-[48px] flex-none cursor-pointer snap-start items-center gap-2.5 px-1 pb-3.5 font-sans text-sm whitespace-nowrap transition-colors duration-200 focus-visible:-outline-offset-2 sm:text-[0.9375rem]',
                                    isSelected
                                        ? 'font-medium text-[#F8FAFC]'
                                        : 'font-normal text-[#94A3B8] hover:text-[#F8FAFC]',
                                )}
                            >
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'h-1.5 w-1.5 rounded-full transition-opacity duration-200',
                                        sector.accentBarClass,
                                        isSelected
                                            ? 'opacity-100'
                                            : 'opacity-0',
                                    )}
                                />
                                <span>{sector.tabLabel}</span>
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 transition-opacity duration-200',
                                        sector.accentBarClass,
                                        isSelected
                                            ? 'opacity-100'
                                            : 'opacity-0',
                                    )}
                                />
                            </button>
                        );
                    })}
                </div>

                {/* Editorial Split Stage: clear hierarchy on left, unobstructed visual mockup on right */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#060A12]/90 sm:mt-10 lg:grid lg:grid-cols-12">
                    {/* Visual showcase (top on mobile, right on desktop) */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-black lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-l">
                        {SECTOR_SOLUTIONS.map((sector, index) => {
                            const isSelected = index === activeIndex;

                            return (
                                <img
                                    key={sector.id}
                                    src={sector.imageSrc}
                                    alt={isSelected ? sector.imageAlt : ''}
                                    aria-hidden={isSelected ? undefined : true}
                                    width={sector.imageWidth}
                                    height={sector.imageHeight}
                                    loading="lazy"
                                    decoding="async"
                                    className={cn(
                                        'pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                                        sector.imagePositionClass,
                                        isSelected
                                            ? 'opacity-100'
                                            : 'opacity-0',
                                    )}
                                />
                            );
                        })}

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A12]/65 via-transparent to-black/15 lg:bg-gradient-to-r lg:from-[#060A12]/70 lg:via-transparent lg:to-transparent"
                        />
                    </div>

                    {/* Narrative & CTA panel (bottom on mobile, left on desktop) */}
                    <div
                        style={{
                            backgroundImage: activeSector.accentAmbientGlow,
                        }}
                        className="grid items-center p-6 sm:p-10 lg:order-1 lg:col-span-5 lg:p-12"
                    >
                        {SECTOR_SOLUTIONS.map((sector, index) => {
                            const isSelected = index === activeIndex;
                            const tabId = `${idPrefix}-tab-${sector.id}`;

                            return (
                                <div
                                    key={sector.id}
                                    ref={(element) => {
                                        panelRefs.current[index] = element;
                                    }}
                                    role="tabpanel"
                                    aria-labelledby={tabId}
                                    tabIndex={isSelected ? 0 : undefined}
                                    hidden={
                                        isSelected
                                            ? false
                                            : ('until-found' as unknown as boolean)
                                    }
                                    className="col-start-1 row-start-1 flex flex-col justify-between outline-none"
                                >
                                    <div>
                                        <h3 className="font-sans text-2xl leading-[1.2] font-light tracking-[-0.02em] text-[#F8FAFC] sm:text-[1.75rem]">
                                            {sector.title}
                                        </h3>

                                        <p className="mt-4 max-w-[46ch] font-sans text-sm leading-relaxed font-light text-[#CBD5E1] sm:text-[0.9375rem]">
                                            {sector.focus}
                                        </p>

                                        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                                            {sector.keywords.map((keyword) => (
                                                <li
                                                    key={keyword}
                                                    className="flex items-center gap-3 font-sans text-sm font-normal text-[#E2E8F0]"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            'h-0.5 w-3.5 shrink-0 rounded-full',
                                                            sector.accentBarClass,
                                                        )}
                                                    />
                                                    <span>{keyword}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-8">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenSectorId(sector.id)
                                            }
                                            aria-label={`Conoce más sobre el panel de control para ${sector.ariaLabel}`}
                                            className={cn(
                                                'group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 font-sans text-sm font-medium tracking-[-0.01em] text-[#F8FAFC] transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                                sector.accentButtonHoverClass,
                                            )}
                                        >
                                            <span>Conoce más</span>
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
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <SectorDetailModal
                sectorId={openSectorId}
                contact={contact}
                onClose={() => setOpenSectorId(null)}
            />
        </section>
    );
}
