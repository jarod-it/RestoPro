import { Head } from '@inertiajs/react';
import TalentSearchScreen from '@/components/screens/company/talents/talent-search-screen';
import { index } from '@/routes/company/talents';

type Props = React.ComponentProps<typeof TalentSearchScreen>;

export default function TalentsIndex(props: Props) {
    return (
        <>
            <Head title="Profils disponibles" />
            <TalentSearchScreen {...props} />
        </>
    );
}

TalentsIndex.layout = {
    breadcrumbs: [{ title: 'Profils disponibles', href: index() }],
};
