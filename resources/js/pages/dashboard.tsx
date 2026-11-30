import { Head } from '@inertiajs/react';
import ClientDashboardScreen from '@/components/screens/client/dashboard-screen';
import { dashboard } from '@/routes';
import type { ApplicationSummary, ClientAccount } from '@/types';

type Props = {
    account: ClientAccount;
    applications: ApplicationSummary[];
};

export default function Dashboard({ account, applications }: Props) {
    return (
        <>
            <Head title="Espace client" />
            <ClientDashboardScreen
                account={account}
                applications={applications}
            />
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Espace client',
            href: dashboard(),
        },
    ],
};
