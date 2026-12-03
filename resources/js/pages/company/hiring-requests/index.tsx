import { Head } from '@inertiajs/react';
import HiringRequestsScreen from '@/components/screens/company/hiring-requests/hiring-requests-screen';
import { index } from '@/routes/company/hiring-requests';

type Props = React.ComponentProps<typeof HiringRequestsScreen>;

export default function HiringRequestsIndex(props: Props) {
    return (
        <>
            <Head title="Demandes d'embauche" />
            <HiringRequestsScreen {...props} />
        </>
    );
}

HiringRequestsIndex.layout = {
    breadcrumbs: [{ title: "Demandes d'embauche", href: index() }],
};
