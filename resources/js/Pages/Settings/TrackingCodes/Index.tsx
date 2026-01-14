import SettingsLayout from '@/Layouts/SettingsLayout';
import { Link, router, usePage } from '@inertiajs/react';
import { T, useTranslate } from '@tolgee/react';
import { PencilIcon, PlusIcon, TrashIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/Components/ui/dialog';
import { Label } from '@/Components/ui/label';

type TrackingCode = {
    id: number;
    name: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

type PageProps = {
    trackingCodes: TrackingCode[];
    flash?: {
        success?: string;
        error?: string;
    };
};

export default function Index({ trackingCodes }: PageProps) {
    const { t } = useTranslate();
    const flash = usePage().props.flash as PageProps['flash'] | undefined;
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [trackingCodeToDelete, setTrackingCodeToDelete] = useState<
        number | null
    >(null);

    useEffect(() => {
        if (flash?.success) {
            setDeleteDialogOpen(false);
            setTrackingCodeToDelete(null);
        }
    }, [flash?.success]);

    function openDeleteDialog(id: number) {
        setTrackingCodeToDelete(id);
        setDeleteDialogOpen(true);
    }

    function closeDeleteDialog() {
        setDeleteDialogOpen(false);
        setTrackingCodeToDelete(null);
    }

    function handleDelete(id: number) {
        router.delete(route('settings.tracking-codes.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteDialogOpen(false);
                setTrackingCodeToDelete(null);
            },
        });
    }

    function renderStatusLabel(tc: TrackingCode) {
        const statusKey = tc.is_active
            ? 'trackingCodes.index.active'
            : 'trackingCodes.index.inactive';
        const statusClass = tc.is_active
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800';

        return (
            <Label
                className={`mr-2 rounded-full px-2 py-0.5 text-xs font-semibold ${statusClass}`}
            >
                <T
                    keyName={statusKey}
                    defaultValue={tc.is_active ? 'Active' : 'Inactive'}
                />
            </Label>
        );
    }

    return (
        <SettingsLayout
            title="Tracking Codes"
            titleKeyName="trackingCodes.index.title"
            descriptionKeyName="trackingCodes.index.subtitle"
            descriptionDefaultValue="Manage the tracking scripts that run on your customer pages."
            actions={
                <Button
                    asChild
                    variant="default"
                    className="gap-2 px-4 max-sm:w-full max-sm:px-2 max-sm:text-sm"
                >
                    <Link href={route('settings.tracking-codes.create')}>
                        <PlusIcon className="size-3.5 text-white" />
                        <T
                            keyName="trackingCodes.index.add"
                            defaultValue="Add Tracking Code"
                        />
                    </Link>
                </Button>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end" />
                    <div className="h-6" />

                    {trackingCodes.length === 0 ? (
                        <Card>
                            <CardContent className="p-6 text-center">
                                <p className="text-sm font-semibold">
                                    <T
                                        keyName="trackingCodes.index.empty.title"
                                        defaultValue="No tracking codes yet"
                                    />
                                </p>
                                <div className="h-2" />
                                <p className="text-sm text-muted-foreground">
                                    <T
                                        keyName="trackingCodes.index.empty.description"
                                        defaultValue="Create your first tracking code to start tracking customer page visits."
                                    />
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-6">
                            {trackingCodes.map((tc) => (
                                <Card key={tc.id}>
                                    <CardContent className="flex flex-col p-6 max-sm:select-none">
                                        <div className="flex w-full flex-row flex-wrap items-center gap-4 max-md:flex-col max-md:items-start">
                                            <div className="flex w-full min-w-0 flex-col md:w-2/3">
                                                <div className="mb-1 flex flex-row items-center gap-1">
                                                    <Link
                                                        href={route(
                                                            'settings.tracking-codes.edit',
                                                            tc.id,
                                                        )}
                                                    >
                                                        <h3 className="whitespace-nowrap text-xl font-bold text-gray-900">
                                                            {tc.name}
                                                        </h3>
                                                    </Link>
                                                </div>
                                                <div className="mt-1 text-sm text-muted-foreground">
                                                    <T
                                                        keyName="trackingCodes.index.updated"
                                                        defaultValue="Updated"
                                                    />{' '}
                                                    {tc.updated_at}
                                                </div>
                                            </div>

                                            <div className="ml-auto flex w-full flex-row items-center justify-end gap-2 sm:w-auto">
                                                {renderStatusLabel(tc)}
                                                <Link
                                                    href={route(
                                                        'settings.tracking-codes.edit',
                                                        tc.id,
                                                    )}
                                                    title={t(
                                                        'trackingCodes.index.edit',
                                                        'Edit tracking code',
                                                    )}
                                                    className="inline-flex flex-none items-center p-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                >
                                                    <PencilIcon className="size-4 flex-none" />
                                                </Link>
                                                <button
                                                    type="button"
                                                    title={t(
                                                        'trackingCodes.index.delete',
                                                        'Delete tracking code',
                                                    )}
                                                    className="inline-flex flex-none items-center p-2 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive sm:text-sm"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        openDeleteDialog(tc.id);
                                                    }}
                                                >
                                                    <TrashIcon className="size-4 flex-none" />
                                                </button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Delete Confirmation Dialog */}
                    <Dialog
                        open={deleteDialogOpen}
                        onOpenChange={setDeleteDialogOpen}
                    >
                        <DialogContent>
                            <div className="space-y-5">
                                <DialogHeader>
                                    <DialogTitle className="sm:text-center">
                                        {t(
                                            'trackingCodes.index.deleteTitle',
                                            'Delete tracking code',
                                        )}
                                    </DialogTitle>
                                    <DialogDescription className="sm:text-center">
                                        {t(
                                            'trackingCodes.index.deleteDesc',
                                            'Are you sure you want to delete this tracking code? This action cannot be undone.',
                                        )}
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="justify-start px-4 text-black max-sm:-ml-4 sm:-mb-2"
                                        onClick={closeDeleteDialog}
                                        type="button"
                                    >
                                        <T
                                            keyName="confirm_dialog.cancel"
                                            defaultValue="Cancel"
                                        />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="justify-start px-4 text-destructive max-sm:-ml-4 sm:-mb-2"
                                        type="button"
                                        onClick={() =>
                                            trackingCodeToDelete &&
                                            handleDelete(trackingCodeToDelete)
                                        }
                                    >
                                        {t(
                                            'confirm_dialog.delete',
                                            'Yes, delete',
                                        )}
                                    </Button>
                                </DialogFooter>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </SettingsLayout>
    );
}

