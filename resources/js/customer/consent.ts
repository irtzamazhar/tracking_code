export type CookieConsentChoice = 'accept_all' | 'reject_all';

const STORAGE_KEY = 'cookie_consent_v1';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

type StoredConsent = {
    choice: CookieConsentChoice;
    expiresAt: number;
};

export function getCookieConsent(): CookieConsentChoice | null {
    if (typeof window === 'undefined') return null;

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;

        const parsed = JSON.parse(raw) as Partial<StoredConsent>;
        if (!parsed.choice || !parsed.expiresAt) return null;

        if (Date.now() > parsed.expiresAt) {
            window.localStorage.removeItem(STORAGE_KEY);
            return null;
        }

        if (parsed.choice !== 'accept_all' && parsed.choice !== 'reject_all') {
            return null;
        }

        return parsed.choice;
    } catch {
        return null;
    }
}

export function setCookieConsent(choice: CookieConsentChoice) {
    if (typeof window === 'undefined') return;

    const stored: StoredConsent = {
        choice,
        expiresAt: Date.now() + THIRTY_DAYS_MS,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));

    window.dispatchEvent(
        new CustomEvent('cookie-consent-changed', { detail: { choice } }),
    );
}

