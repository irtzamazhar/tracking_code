import { useEffect, useMemo, useState } from 'react';
import { T } from '@tolgee/react';

import { Button } from '@/Components/ui/button';
import { getCookieConsent, setCookieConsent } from '@/customer/consent';

type Props = {
    onChoice?: (choice: 'accept_all' | 'reject_all') => void;
};

export function CookieBanner({ onChoice }: Props) {
    const [choice, setChoice] = useState<'accept_all' | 'reject_all' | null>(
        null,
    );

    useEffect(() => {
        setChoice(getCookieConsent());
    }, []);

    const isVisible = useMemo(() => choice === null, [choice]);

    if (!isVisible) return null;

    const acceptAll = () => {
        setCookieConsent('accept_all');
        setChoice('accept_all');
        onChoice?.('accept_all');
    };

    const rejectAll = () => {
        setCookieConsent('reject_all');
        setChoice('reject_all');
        onChoice?.('reject_all');
    };

    return (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <div className="text-sm text-gray-700">
                    <div className="font-medium text-gray-900">
                        <T
                            keyName="cookieBanner.title"
                            defaultValue="We use cookies"
                        />
                    </div>
                    <div className="mt-1 text-sm text-gray-600">
                        <T
                            keyName="cookieBanner.body"
                            defaultValue="We use cookies to run analytics and improve your experience. You can accept or reject all cookies."
                        />
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <Button variant="outline" onClick={rejectAll}>
                        <T
                            keyName="cookieBanner.rejectAll"
                            defaultValue="Reject all"
                        />
                    </Button>
                    <Button onClick={acceptAll}>
                        <T
                            keyName="cookieBanner.acceptAll"
                            defaultValue="Accept all"
                        />
                    </Button>
                </div>
            </div>
        </div>
    );
}

