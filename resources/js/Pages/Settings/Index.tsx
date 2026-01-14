import SettingsLayout from '@/Layouts/SettingsLayout';
import { Link } from '@inertiajs/react';
import { T } from '@tolgee/react';
import { ChevronRightIcon, CodeIcon } from 'lucide-react';

import { Card, CardContent } from '@/Components/ui/card';

export default function SettingsIndex() {
    return (
        <SettingsLayout
            title="Settings"
            titleKeyName="settings.index.title"
            descriptionKeyName="settings.index.subtitle"
            descriptionDefaultValue="Manage your workspace settings."
        >
            <div className="py-12">
                <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardContent className="p-0">
                            <Link
                                href={route('settings.tracking-codes.index')}
                                className="flex items-center justify-between gap-4 p-5 hover:bg-gray-50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <CodeIcon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">
                                            <T
                                                keyName="settings.index.trackingCodes.title"
                                                defaultValue="Tracking Codes"
                                            />
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            <T
                                                keyName="settings.index.trackingCodes.subtitle"
                                                defaultValue="Manage scripts that can run on your customer pages after consent."
                                            />
                                        </div>
                                    </div>
                                </div>

                                <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </SettingsLayout>
    );
}

