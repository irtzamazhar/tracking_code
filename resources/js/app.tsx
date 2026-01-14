import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { TolgeeProvider } from '@tolgee/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

import { tolgee } from './i18n/tolgee';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <TolgeeProvider tolgee={tolgee} fallback={<span />}>
                <App {...props} />
            </TolgeeProvider>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});
