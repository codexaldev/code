import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

export interface UseImageSequenceScrollOptions {
    frameCount: number;
    desktopDirectory: string;
    mobileDirectory: string;
    mobileBreakpointPx?: number;
    lerpFactor?: number;
    filePrefix?: string;
    fileExtension?: string;
    padLength?: number;
}

export interface UseImageSequenceScrollResult {
    containerRef: RefObject<HTMLElement | null>;
    canvasRef: RefObject<HTMLCanvasElement | null>;
    fallbackVideoRef: RefObject<HTMLVideoElement | null>;
    progress: number;
    isReducedMotion: boolean;
    useVideoFallback: boolean;
    isFirstFrameReady: boolean;
}

function buildFrameUrl(
    directory: string,
    index: number,
    prefix: string,
    padLength: number,
    extension: string,
): string {
    const padded = String(index + 1).padStart(padLength, '0');

    return `${directory}/${prefix}${padded}.${extension}`;
}

/**
 * Build a progressive preload order:
 * 1. Keyframe stride (every 8th frame + final frame) so fast scrubbing always has a crisp neighbor.
 * 2. Intermediate strides (4, 2) for rapid smoothness.
 * 3. Remaining frames sequentially.
 */
function buildPreloadOrder(frameCount: number, skipIndex: number): number[] {
    const visited = new Set<number>([skipIndex]);
    const order: number[] = [];

    const addIfNew = (idx: number) => {
        if (idx >= 0 && idx < frameCount && !visited.has(idx)) {
            visited.add(idx);
            order.push(idx);
        }
    };

    addIfNew(frameCount - 1);

    for (const stride of [8, 4, 2, 1]) {
        for (let idx = 0; idx < frameCount; idx += stride) {
            addIfNew(idx);
        }
    }

    return order;
}

function findNearestLoadedFrame(
    frames: Array<HTMLImageElement | null>,
    targetIndex: number,
): { image: HTMLImageElement; index: number } | null {
    const exact = frames[targetIndex];

    if (exact) {
        return { image: exact, index: targetIndex };
    }

    for (let offset = 1; offset < frames.length; offset += 1) {
        const backward = targetIndex - offset;

        if (backward >= 0 && frames[backward]) {
            return {
                image: frames[backward] as HTMLImageElement,
                index: backward,
            };
        }

        const forward = targetIndex + offset;

        if (forward < frames.length && frames[forward]) {
            return {
                image: frames[forward] as HTMLImageElement,
                index: forward,
            };
        }
    }

    return null;
}

function drawCoverImage(
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
): void {
    const context = canvas.getContext('2d', { alpha: false });

    if (!context || image.naturalWidth === 0 || image.naturalHeight === 0) {
        return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = Math.max(1, Math.round(canvas.clientWidth));
    const displayHeight = Math.max(1, Math.round(canvas.clientHeight));
    const pixelWidth = Math.round(displayWidth * dpr);
    const pixelHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.fillStyle = '#000000';
    context.fillRect(0, 0, displayWidth, displayHeight);

    const imageAspect = image.naturalWidth / image.naturalHeight;
    const viewportAspect = displayWidth / displayHeight;

    let renderWidth: number;
    let renderHeight: number;
    let offsetX: number;
    let offsetY: number;

    if (viewportAspect > imageAspect) {
        renderWidth = displayWidth;
        renderHeight = displayWidth / imageAspect;
        offsetX = 0;
        offsetY = (displayHeight - renderHeight) / 2;
    } else {
        renderHeight = displayHeight;
        renderWidth = displayHeight * imageAspect;
        offsetX = (displayWidth - renderWidth) / 2;
        offsetY = 0;
    }

    context.drawImage(image, offsetX, offsetY, renderWidth, renderHeight);
}

export function useImageSequenceScroll({
    frameCount,
    desktopDirectory,
    mobileDirectory,
    mobileBreakpointPx = 768,
    lerpFactor = 0.14,
    filePrefix = 'frame_',
    fileExtension = 'webp',
    padLength = 4,
}: UseImageSequenceScrollOptions): UseImageSequenceScrollResult {
    const containerRef = useRef<HTMLElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);

    const [progress, setProgress] = useState(0);
    const [isReducedMotion, setIsReducedMotion] = useState(false);
    const [useVideoFallback, setUseVideoFallback] = useState(false);
    const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);

    useEffect(() => {
        const reducedMotionQuery = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        );
        const mobileViewportQuery = window.matchMedia(
            `(max-width: ${mobileBreakpointPx - 1}px)`,
        );

        let isCancelled = false;
        let rafId: number | null = null;
        let currentProgress = 0;
        let targetProgress = 0;
        let lastReportedProgress = -1;
        let lastDrawnFrameIndex = -1;
        let activeLoadGeneration = 0;
        let loadedFrames: Array<HTMLImageElement | null> = Array.from(
            { length: frameCount },
            () => null,
        );

        const computeScrollProgress = (): number => {
            const container = containerRef.current;

            if (!container) {
                return 0;
            }

            const rect = container.getBoundingClientRect();
            const scrollableHeight = rect.height - window.innerHeight;

            if (scrollableHeight <= 0) {
                return 0;
            }

            const raw = -rect.top / scrollableHeight;

            return Math.min(1, Math.max(0, raw));
        };

        const renderFrameAtProgress = (
            normalizedProgress: number,
            forceRedraw = false,
        ) => {
            const canvas = canvasRef.current;

            if (!canvas) {
                return;
            }

            const desiredIndex = Math.min(
                frameCount - 1,
                Math.max(0, Math.round(normalizedProgress * (frameCount - 1))),
            );
            const resolved = findNearestLoadedFrame(loadedFrames, desiredIndex);

            if (!resolved) {
                return;
            }

            if (forceRedraw || resolved.index !== lastDrawnFrameIndex) {
                drawCoverImage(canvas, resolved.image);
                lastDrawnFrameIndex = resolved.index;
            }
        };

        const syncFallbackVideo = (normalizedProgress: number) => {
            const video = fallbackVideoRef.current;

            if (
                !video ||
                !Number.isFinite(video.duration) ||
                video.duration <= 0
            ) {
                return;
            }

            const targetTime = normalizedProgress * video.duration;

            if (Math.abs(video.currentTime - targetTime) > 0.02) {
                video.currentTime = targetTime;
            }
        };

        const reportProgress = (value: number, force = false) => {
            if (force || Math.abs(value - lastReportedProgress) >= 0.0025) {
                lastReportedProgress = value;
                setProgress(value);
            }
        };

        const tick = () => {
            rafId = null;

            if (isCancelled || reducedMotionQuery.matches) {
                return;
            }

            const delta = targetProgress - currentProgress;

            if (Math.abs(delta) < 0.0005) {
                currentProgress = targetProgress;
            } else {
                currentProgress += delta * lerpFactor;
            }

            renderFrameAtProgress(currentProgress);
            syncFallbackVideo(currentProgress);
            reportProgress(currentProgress, currentProgress === targetProgress);

            if (currentProgress !== targetProgress) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        const scheduleTick = () => {
            if (rafId === null && !isCancelled && !reducedMotionQuery.matches) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        const loadFrame = (
            directory: string,
            index: number,
            generation: number,
        ): Promise<HTMLImageElement | null> => {
            return new Promise((resolve) => {
                const img = new Image();
                img.decoding = 'async';

                const finishSuccess = () => {
                    if (isCancelled || generation !== activeLoadGeneration) {
                        resolve(null);

                        return;
                    }

                    loadedFrames[index] = img;
                    resolve(img);
                };

                img.onload = () => {
                    if (typeof img.decode === 'function') {
                        img.decode().then(finishSuccess, finishSuccess);
                    } else {
                        finishSuccess();
                    }
                };

                img.onerror = () => {
                    resolve(null);
                };

                img.src = buildFrameUrl(
                    directory,
                    index,
                    filePrefix,
                    padLength,
                    fileExtension,
                );
            });
        };

        const startSequenceLoading = () => {
            activeLoadGeneration += 1;
            const generation = activeLoadGeneration;
            const isMobile = mobileViewportQuery.matches;
            const directory = isMobile ? mobileDirectory : desktopDirectory;
            const reduced = reducedMotionQuery.matches;

            setIsReducedMotion(reduced);
            loadedFrames = Array.from({ length: frameCount }, () => null);
            lastDrawnFrameIndex = -1;

            const initialIndex = reduced ? frameCount - 1 : 0;

            if (reduced) {
                currentProgress = 1;
                targetProgress = 1;
                reportProgress(1, true);
            } else {
                const initialProgress = computeScrollProgress();
                currentProgress = initialProgress;
                targetProgress = initialProgress;
                reportProgress(initialProgress, true);
            }

            void loadFrame(directory, initialIndex, generation).then(
                (firstImage) => {
                    if (isCancelled || generation !== activeLoadGeneration) {
                        return;
                    }

                    if (!firstImage) {
                        setUseVideoFallback(true);

                        return;
                    }

                    setUseVideoFallback(false);
                    setIsFirstFrameReady(true);
                    renderFrameAtProgress(reduced ? 1 : currentProgress, true);

                    if (reduced) {
                        return;
                    }

                    const queue = buildPreloadOrder(frameCount, initialIndex);
                    const concurrency = isMobile ? 4 : 6;
                    let cursor = 0;

                    const runWorker = async () => {
                        while (
                            cursor < queue.length &&
                            !isCancelled &&
                            generation === activeLoadGeneration
                        ) {
                            const frameIndex = queue[cursor];
                            cursor += 1;
                            const loaded = await loadFrame(
                                directory,
                                frameIndex,
                                generation,
                            );

                            if (
                                loaded &&
                                !isCancelled &&
                                generation === activeLoadGeneration
                            ) {
                                const desired = Math.round(
                                    currentProgress * (frameCount - 1),
                                );

                                if (
                                    Math.abs(frameIndex - desired) <
                                    Math.abs(lastDrawnFrameIndex - desired)
                                ) {
                                    renderFrameAtProgress(
                                        currentProgress,
                                        true,
                                    );
                                }
                            }
                        }
                    };

                    for (let worker = 0; worker < concurrency; worker += 1) {
                        void runWorker();
                    }
                },
            );
        };

        const handleScroll = () => {
            if (reducedMotionQuery.matches) {
                return;
            }

            targetProgress = computeScrollProgress();
            scheduleTick();
        };

        const handleResize = () => {
            if (!reducedMotionQuery.matches) {
                targetProgress = computeScrollProgress();
                currentProgress = targetProgress;
                reportProgress(currentProgress, true);
            }

            renderFrameAtProgress(
                reducedMotionQuery.matches ? 1 : currentProgress,
                true,
            );
        };

        const handleMediaChange = () => {
            startSequenceLoading();
        };

        startSequenceLoading();

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });
        mobileViewportQuery.addEventListener('change', handleMediaChange);
        reducedMotionQuery.addEventListener('change', handleMediaChange);

        const canvasElement = canvasRef.current;
        let resizeRafId: number | null = null;
        const resizeObserver =
            canvasElement && typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(() => {
                      if (resizeRafId !== null) {
                          window.cancelAnimationFrame(resizeRafId);
                      }

                      resizeRafId = window.requestAnimationFrame(() => {
                          resizeRafId = null;

                          if (!isCancelled) {
                              renderFrameAtProgress(
                                  reducedMotionQuery.matches
                                      ? 1
                                      : currentProgress,
                                  true,
                              );
                          }
                      });
                  })
                : null;

        if (canvasElement && resizeObserver) {
            resizeObserver.observe(canvasElement);
        }

        return () => {
            isCancelled = true;
            activeLoadGeneration += 1;

            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }

            if (resizeRafId !== null) {
                window.cancelAnimationFrame(resizeRafId);
            }

            resizeObserver?.disconnect();
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
            mobileViewportQuery.removeEventListener(
                'change',
                handleMediaChange,
            );
            reducedMotionQuery.removeEventListener('change', handleMediaChange);
        };
    }, [
        desktopDirectory,
        fileExtension,
        filePrefix,
        frameCount,
        lerpFactor,
        mobileBreakpointPx,
        mobileDirectory,
        padLength,
    ]);

    return {
        containerRef,
        canvasRef,
        fallbackVideoRef,
        progress,
        isReducedMotion,
        useVideoFallback,
        isFirstFrameReady,
    };
}
