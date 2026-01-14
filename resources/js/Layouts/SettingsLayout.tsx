import { PropsWithChildren, ReactNode } from 'react';
import { Head, Link } from '@inertiajs/react';
import { T } from '@tolgee/react';

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

type Props = PropsWithChildren<{
    title: string;
    titleKeyName: string;
    descriptionKeyName?: string;
    descriptionDefaultValue?: string;
    actions?: ReactNode;
    breadcrumbs?: ReactNode;
}>;

export default function SettingsLayout({
    title,
    titleKeyName,
    descriptionKeyName,
    descriptionDefaultValue,
    actions,
    breadcrumbs,
    children,
}: Props) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                        <div className="text-sm text-gray-500">
                            {breadcrumbs ?? (
                                <>
                                    <Link
                                        href={route('settings.index')}
                                        className="font-medium text-gray-700 hover:text-gray-900"
                                    >
                                        <T
                                            keyName="nav.settings"
                                            defaultValue="Settings"
                                        />
                                    </Link>
                                </>
                            )}
                        </div>
                        <h2 className="mt-1 truncate text-xl font-semibold leading-tight text-gray-800">
                            <T keyName={titleKeyName} defaultValue={title} />
                        </h2>
                        {descriptionKeyName ? (
                            <p className="mt-1 text-sm text-gray-500">
                                <T
                                    keyName={descriptionKeyName}
                                    defaultValue={
                                        descriptionDefaultValue ?? ''
                                    }
                                />
                            </p>
                        ) : null}
                    </div>

                    {actions ? (
                        <div className="shrink-0">{actions}</div>
                    ) : null}
                </div>
            }
        >
            <Head title={title} />
            {children}
        </AuthenticatedLayout>
    );
}

