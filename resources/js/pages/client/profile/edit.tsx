import { Head } from '@inertiajs/react';
import WorkerProfileForm from '@/components/screens/client/profile/worker-profile-form';

type Props = React.ComponentProps<typeof WorkerProfileForm>;

export default function WorkerProfileEdit(props: Props) {
    return (
        <>
            <Head title="Mon profil" />
            <div className="p-4">
                <WorkerProfileForm {...props} />
            </div>
        </>
    );
}
