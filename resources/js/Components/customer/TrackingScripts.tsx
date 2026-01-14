import { useEffect, useMemo, useState } from 'react';

import { getCookieConsent } from '@/customer/consent';

type TrackingCode = {
    id: number;
    script: string;
};

type Props = {
    trackingCodes: TrackingCode[];
};

function injectScript(id: number, script: string) {
    const domId = `tracking-code-${id}`;
    if (document.getElementById(domId)) return;

    const el = document.createElement('script');
    el.id = domId;
    el.type = 'text/javascript';
    el.dataset.trackingCodeId = String(id);
    el.text = script;

    document.head.appendChild(el);
}

export function TrackingScripts({ trackingCodes }: Props) {
    const [consent, setConsent] = useState(getCookieConsent());

    useEffect(() => {
        const handler = () => setConsent(getCookieConsent());
        window.addEventListener('cookie-consent-changed', handler as EventListener);
        window.addEventListener('storage', handler);
        return () => {
            window.removeEventListener(
                'cookie-consent-changed',
                handler as EventListener,
            );
            window.removeEventListener('storage', handler);
        };
    }, []);

    const canRun = consent === 'accept_all';

    const safeCodes = useMemo(
        () =>
            trackingCodes
                .filter((c) => typeof c.script === 'string' && c.script.trim())
                .map((c) => ({ ...c, script: c.script.trim() })),
        [trackingCodes],
    );

    useEffect(() => {
        if (!canRun) return;

        for (const code of safeCodes) {
            injectScript(code.id, code.script);
        }
    }, [canRun, safeCodes]);

    return null;
}

