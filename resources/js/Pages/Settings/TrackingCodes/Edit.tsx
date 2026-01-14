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

type TrackingCode = {
    id: number;
    name: string;
    script: string;
    is_active: boolean;
};

type Props = {
    trackingCode: TrackingCode;
};

export default function Edit({ trackingCode }: Props) {
    const form = useForm<TrackingCodeFormData>({
        name: trackingCode.name ?? '',
        script: trackingCode.script ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('settings.tracking-codes.update', trackingCode.id));
    };

    return (
        <SettingsLayout
            title="Edit Tracking Code"
            titleKeyName="trackingCodes.edit.title"
            descriptionKeyName="trackingCodes.edit.subtitle"
            descriptionDefaultValue="Update the name or script for this tracking code."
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
                                            keyName="common.saveChanges"
                                            defaultValue="Save changes"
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

