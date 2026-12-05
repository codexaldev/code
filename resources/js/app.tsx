import { createInertiaApp } from '@inertiajs/react';

const configuredAppName = import.meta.env.VITE_APP_NAME?.trim();
const appName =
    configuredAppName &&
    configuredAppName !== 'Laravel' &&
    configuredAppName.toUpperCase() !== 'CODEXAL'
        ? configuredAppName
        : 'Codexal';

void createInertiaApp({
    title: (title) => (title ? `${title} | ${appName}` : appName),
    progress: {
        color: '#38BDF8',
    },
});
