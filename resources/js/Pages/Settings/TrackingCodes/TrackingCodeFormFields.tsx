import { T } from '@tolgee/react';

import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';

export type TrackingCodeFormData = {
    name: string;
    script: string;
};

type Props = {
    data: TrackingCodeFormData;
    setData: (key: keyof TrackingCodeFormData, value: string) => void;
    errors?: Partial<Record<keyof TrackingCodeFormData, string>>;
    disabled?: boolean;
};

export function TrackingCodeFormFields({
    data,
    setData,
    errors,
    disabled,
}: Props) {
    return (
        <div className="space-y-5">
            <div className="space-y-2">
                <Label htmlFor="name">
                    <T
                        keyName="trackingCodes.fields.name.label"
                        defaultValue="Name"
                    />
                </Label>
                <Input
                    id="name"
                    name="name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    disabled={disabled}
                    placeholder="Google Analytics"
                />
                {errors?.name ? (
                    <div className="text-sm text-destructive">{errors.name}</div>
                ) : null}
            </div>

            <div className="space-y-2">
                <Label htmlFor="script">
                    <T
                        keyName="trackingCodes.fields.script.label"
                        defaultValue="Tracking code script"
                    />
                </Label>
                <Textarea
                    id="script"
                    name="script"
                    value={data.script}
                    onChange={(e) => setData('script', e.target.value)}
                    disabled={disabled}
                    rows={8}
                    placeholder={`// Paste JS here without <script> tags\nconsole.log('tracking');`}
                />
                <p className="text-sm text-muted-foreground">
                    <T
                        keyName="trackingCodes.fields.script.help"
                        defaultValue="Paste JavaScript without <script> tags. We'll wrap it when executing."
                    />
                </p>
                {errors?.script ? (
                    <div className="text-sm text-destructive">
                        {errors.script}
                    </div>
                ) : null}
            </div>
        </div>
    );
}

