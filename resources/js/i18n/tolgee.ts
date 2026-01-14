import { TolgeeCore } from '@tolgee/core';

const options: Record<string, unknown> = {
    language: import.meta.env.VITE_APP_LOCALE || 'en',
};

if (import.meta.env.VITE_TOLGEE_API_URL) {
    options.apiUrl = import.meta.env.VITE_TOLGEE_API_URL;
}

if (import.meta.env.VITE_TOLGEE_API_KEY) {
    options.apiKey = import.meta.env.VITE_TOLGEE_API_KEY;
}

export const tolgee = TolgeeCore().init(options);

