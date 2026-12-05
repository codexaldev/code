import { useImageSequenceScroll } from '@/hooks/useImageSequenceScroll';
import { cn } from '@/lib/utils';

interface SequencePhase {
    id: string;
    heading: string;
    caption: string;
    start: number;
    end: number;
    desktopAlignment: 'left' | 'right';
}

const TOTAL_SEQUENCE_FRAMES = 150;

const SEQUENCE_PHASES: readonly SequencePhase[] = [
    {
        id: 'precision',
        heading: '01 // PRECISIÓN',
        caption: 'DISEÑO ESTRUCTURADO PARA OPERACIONES REALES.',
        start: 0,
        end: 0.3,
        desktopAlignment: 'left',
    },
    {
        id: 'architecture',
        heading: '02 // ARQUITECTURA',
        caption: 'CÓDIGO LIMPIO, RÁPIDO Y PREPARADO PARA ESCALAR.',
        start: 0.35,
        end: 0.65,
        desktopAlignment: 'right',
    },
    {
        id: 'core',
        heading: '03 // NÚCLEO CODEXAL',
        caption: 'TECNOLOGÍA PROPIA QUE PROTEGE E IMPULSA TU NEGOCIO.',
        start: 0.7,
        end: 0.96,
        desktopAlignment: 'left',
    },
] as const;

function computePhaseMotion(
    progress: number,
    phase: SequencePhase,
): { opacity: number; translateY: number; isVisible: boolean } {
    if (progress < phase.start || progress > phase.end) {
        return { opacity: 0, translateY: 14, isVisible: false };
    }

    const fadeWindow = 0.055;
    let opacity = 1;
    let translateY = 0;

    if (phase.start > 0 && progress < phase.start + fadeWindow) {
        const ratio = (progress - phase.start) / fadeWindow;
        opacity = ratio;
        translateY = (1 - ratio) * 14;
    } else if (progress > phase.end - fadeWindow) {
        const ratio = (phase.end - progress) / fadeWindow;
        opacity = Math.max(0, ratio);
        translateY = -(1 - Math.max(0, ratio)) * 10;
    }

    return {
        opacity: Math.min(1, Math.max(0, opacity)),
        translateY,
        isVisible: opacity > 0.02,
    };
}

export function ScrollSequenceSection() {
    const {
        containerRef,
        canvasRef,
        fallbackVideoRef,
        progress,
        isReducedMotion,
        useVideoFallback,
    } = useImageSequenceScroll({
        frameCount: TOTAL_SEQUENCE_FRAMES,
        desktopDirectory: '/images/scroll-sequence',
        mobileDirectory: '/images/scroll-sequence-mobile',
        mobileBreakpointPx: 768,
        lerpFactor: 0.14,
    });

    return (
        <section
            ref={containerRef}
            id="sequence"
            aria-labelledby="sequence-heading"
            className={cn(
                'relative w-full bg-black',
                isReducedMotion
                    ? 'h-svh min-h-[640px]'
                    : 'h-[280vh] lg:h-[420vh]',
            )}
        >
            <h2 id="sequence-heading" className="sr-only">
                Arquitectura y tecnología de CODEXAL
            </h2>

            <div className="sticky top-0 h-svh w-full overflow-hidden bg-black">
                {useVideoFallback ? (
                    <video
                        ref={fallbackVideoRef}
                        muted
                        playsInline
                        preload="auto"
                        aria-hidden="true"
                        tabIndex={-1}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    >
                        <source
                            src="/videos/scroll-video.mp4"
                            type="video/mp4"
                        />
                    </video>
                ) : (
                    <canvas
                        ref={canvasRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 block h-full w-full bg-black"
                    />
                )}

                {/* Seamless vertical dissolves into #000000 with zero hard seams */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-black/55 to-transparent sm:h-32"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black via-black/80 to-transparent lg:h-36 lg:via-black/50"
                />

                {/* Subtle flanking contrast gradients on desktop while keeping the center untouched */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-80 bg-gradient-to-r from-black/80 via-black/35 to-transparent lg:block"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 hidden w-80 bg-gradient-to-l from-black/80 via-black/35 to-transparent lg:block"
                />

                {isReducedMotion ? (
                    <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-6 pt-24 pb-12 sm:px-10 lg:items-center lg:px-12 lg:py-24">
                        <div className="flex max-w-xs flex-col gap-6 sm:max-w-sm lg:max-w-[290px]">
                            {SEQUENCE_PHASES.map((phase) => (
                                <div
                                    key={phase.id}
                                    className="border-l border-white/15 pl-4"
                                >
                                    <h3 className="font-sans text-base font-light tracking-[0.16em] text-[#F8FAFC] uppercase sm:text-lg">
                                        {phase.heading}
                                    </h3>
                                    <p className="mt-2 font-mono text-xs leading-relaxed tracking-wider text-[#94A3B8] uppercase sm:text-[0.8125rem]">
                                        {phase.caption}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="pointer-events-none relative z-10 h-full w-full">
                            {SEQUENCE_PHASES.map((phase) => {
                                const motion = computePhaseMotion(
                                    progress,
                                    phase,
                                );
                                const isRightAligned =
                                    phase.desktopAlignment === 'right';

                                return (
                                    <div
                                        key={phase.id}
                                        aria-hidden={!motion.isVisible}
                                        className={cn(
                                            'absolute right-20 bottom-10 left-6 sm:right-24 sm:bottom-14 sm:left-10 lg:bottom-auto',
                                            isRightAligned
                                                ? 'lg:top-28 lg:right-8 lg:left-auto lg:w-[215px] lg:text-right xl:right-10 xl:w-[225px]'
                                                : 'lg:top-1/2 lg:right-auto lg:left-10 lg:w-[250px] lg:-translate-y-1/2 lg:text-left xl:left-14 xl:w-[270px]',
                                        )}
                                    >
                                        <div
                                            style={{
                                                opacity: motion.opacity,
                                                transform: `translate3d(0, ${motion.translateY.toFixed(1)}px, 0)`,
                                            }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={cn(
                                                    'mb-4 block h-px w-10 bg-[#38BDF8]',
                                                    isRightAligned &&
                                                        'lg:ml-auto',
                                                )}
                                            />
                                            <h3
                                                className={cn(
                                                    'font-sans leading-tight font-light tracking-[0.16em] text-[#F8FAFC] uppercase',
                                                    isRightAligned
                                                        ? 'text-xl sm:text-2xl lg:text-xl xl:text-[1.35rem]'
                                                        : 'text-xl sm:text-2xl lg:text-[1.55rem]',
                                                )}
                                            >
                                                {phase.heading}
                                            </h3>
                                            <p className="mt-3 font-mono text-[0.8125rem] leading-relaxed tracking-wider text-[#94A3B8] uppercase sm:text-sm lg:text-xs xl:text-[0.8125rem]">
                                                {phase.caption}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Accessible static summary for assistive technology without requiring scroll scrubbing */}
                        <ol className="sr-only">
                            {SEQUENCE_PHASES.map((phase) => (
                                <li key={phase.id}>
                                    {phase.heading}: {phase.caption}
                                </li>
                            ))}
                        </ol>

                        {/* Minimal hairline scroll-progress indicator */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-4 z-10 mx-auto flex w-full max-w-7xl items-center px-6 sm:bottom-6 sm:px-10 lg:px-12"
                        >
                            <div className="h-px w-28 overflow-hidden bg-white/15 sm:w-40">
                                <div
                                    style={{
                                        transform: `scaleX(${Math.max(0.04, progress).toFixed(4)})`,
                                    }}
                                    className="h-full w-full origin-left bg-[#38BDF8]"
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
