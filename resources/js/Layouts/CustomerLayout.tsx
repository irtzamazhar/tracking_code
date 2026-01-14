import { PropsWithChildren, ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { T } from '@tolgee/react';

import { CookieBanner } from '@/Components/customer/CookieBanner';
import { TrackingScripts } from '@/Components/customer/TrackingScripts';
import { PageProps } from '@/types';

export default function CustomerLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const { customerTrackingCodes = [] } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-sm font-semibold text-primary">
                        <T keyName="brand.name" defaultValue="Tracking" />
                    </Link>
                    <div className="text-sm text-gray-600">
                        <T
                            keyName="customer.header"
                            defaultValue="Customer page"
                        />
                    </div>
                </div>
            </div>

            {header ? (
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {header}
                </div>
            ) : null}

            <main className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
                {children}
            </main>

            <CookieBanner />
            <TrackingScripts trackingCodes={customerTrackingCodes} />
        </div>
    );
}

