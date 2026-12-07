import { Head } from '@inertiajs/react';
import WorkerProfileForm from '@/components/screens/client/profile/worker-profile-form';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import { edit } from '@/routes/worker-profile';

type Props = React.ComponentProps<typeof WorkerProfileForm>;

export default function WorkerProfileEdit(props: Props) {
    return (
        <>
            <Head title="Mon profil" />
            <PageShell width="form">
                <ConsoleHeader
                    title="Mon profil de disponibilité"
                    subtitle="Publiez vos disponibilités pour que les restaurants vous trouvent sans que vous ayez à postuler."
                />
                <WorkerProfileForm {...props} />
            </PageShell>
        </>
    );
}

WorkerProfileEdit.layout = {
    breadcrumbs: [{ title: 'Mon profil', href: edit() }],
};
