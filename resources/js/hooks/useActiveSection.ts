import { useEffect, useState } from 'react';

interface UseActiveSectionOptions {
    sectionIds: readonly string[];
    enabled?: boolean;
    navbarHeight?: number;
}

/**
 * Track the currently visible section on the landing page while accounting
 * for the fixed navbar height, tall intermediate sections (like #sequence),
 * and reaching the bottom of the document without jumps.
 */
export function useActiveSection({
    sectionIds,
    enabled = true,
    navbarHeight = 80,
}: UseActiveSectionOptions): string | null {
    const [activeSectionId, setActiveSectionId] = useState<string | null>(
        enabled ? (sectionIds[0] ?? null) : null,
    );

    useEffect(() => {
        if (!enabled || sectionIds.length === 0) {
            setActiveSectionId(null);

            return;
        }

        let rafId: number | null = null;

        const computeActiveSection = (): string => {
            const firstId = sectionIds[0] ?? 'home';
            const scrollY = window.scrollY;

            if (scrollY <= 16) {
                return firstId;
            }

            const viewportHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const activationLine =
                navbarHeight + Math.min(viewportHeight * 0.22, 160);

            let currentId = firstId;

            for (const id of sectionIds) {
                const element = document.getElementById(id);

                if (!element) {
                    continue;
                }

                const rect = element.getBoundingClientRect();

                if (rect.top <= activationLine) {
                    currentId = id;
                }
            }

            const isNearDocumentBottom =
                scrollY + viewportHeight >= documentHeight - 24;

            if (isNearDocumentBottom) {
                const lastId = sectionIds[sectionIds.length - 1];

                if (lastId && document.getElementById(lastId)) {
                    return lastId;
                }
            }

            return currentId;
        };

        const syncActiveSection = () => {
            rafId = null;
            const nextId = computeActiveSection();

            setActiveSectionId((previousId) =>
                previousId === nextId ? previousId : nextId,
            );
        };

        const scheduleSync = () => {
            if (rafId !== null) {
                return;
            }

            rafId = window.requestAnimationFrame(syncActiveSection);
        };

        syncActiveSection();
        window.addEventListener('scroll', scheduleSync, { passive: true });
        window.addEventListener('resize', scheduleSync, { passive: true });

        return () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }

            window.removeEventListener('scroll', scheduleSync);
            window.removeEventListener('resize', scheduleSync);
        };
    }, [enabled, navbarHeight, sectionIds]);

    return activeSectionId;
}
