import { Head, usePage } from '@inertiajs/react';
import DemoRequestScreen from '@/components/screens/demo/demo-request-screen';

export default function DemoCreate() {
    const { url } = usePage();

    return (
        <>
            <Head title="Demander une démo" />
            <DemoRequestScreen sent={url.includes('envoye=1')} />
        </>
    );
}
