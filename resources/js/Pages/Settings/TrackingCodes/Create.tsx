import SettingsLayout from '@/Layouts/SettingsLayout';
import { Link, useForm } from '@inertiajs/react';
import { T } from '@tolgee/react';
import { ArrowLeftIcon, SaveIcon } from 'lucide-react';

import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import {
    TrackingCodeFormData,
    TrackingCodeFormFields,
} from './TrackingCodeFormFields';

export default function Create() {
    const form = useForm<TrackingCodeFormData>({
        name: '',
        script: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(route('settings.tracking-codes.store'));
    };

    return (
        <SettingsLayout
            title="Add Tracking Code"
            titleKeyName="trackingCodes.create.title"
            descriptionKeyName="trackingCodes.create.subtitle"
            descriptionDefaultValue="Create a tracking script that can run on your customer pages after consent."
            actions={
                <Button variant="outline" asChild>
                    <Link href={route('settings.tracking-codes.index')}>
                        <ArrowLeftIcon className="mr-2 h-4 w-4" />
                        <T keyName="common.back" defaultValue="Back" />
                    </Link>
                </Button>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardContent>
                            <form onSubmit={submit}>
                                <TrackingCodeFormFields
                                    data={form.data}
                                    setData={form.setData}
                                    errors={form.errors}
                                    disabled={form.processing}
                                />

                                <div className="mt-6 flex items-center justify-end gap-2">
                                    <Button
                                        type="submit"
                                        disabled={form.processing}
                                    >
                                        <SaveIcon className="mr-2 h-4 w-4" />
                                        <T
                                            keyName="common.save"
                                            defaultValue="Save"
                                        />
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </SettingsLayout>
    );
}

