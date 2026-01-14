import CustomerLayout from '@/Layouts/CustomerLayout';
import { Head } from '@inertiajs/react';
import { T } from '@tolgee/react';

export default function Demo() {
    return (
        <CustomerLayout
            header={
                <h1 className="text-2xl font-semibold text-gray-900">
                    <T
                        keyName="customer.demo.title"
                        defaultValue="Customer Demo Page"
                    />
                </h1>
            }
        >
            <Head title="Customer Demo" />

            <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5">
                <p className="text-sm text-gray-700">
                    <T
                        keyName="customer.demo.body"
                        defaultValue="This is a basic customer-facing page. The cookie banner should appear on all /customer/* pages until a choice is made."
                    />
                </p> 
            </div>
        </CustomerLayout>
    );
}

