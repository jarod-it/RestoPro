import { Head } from '@inertiajs/react';
import WorkerCalendar, {
    type CalendarEvent,
} from '@/components/screens/client/calendar/worker-calendar';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import { index } from '@/routes/calendar';

type Props = {
    events: CalendarEvent[];
    availability: { from: string; to: string | null } | null;
};

export default function CalendarIndex({ events, availability }: Props) {
    return (
        <>
            <Head title="Mon calendrier" />
            <PageShell>
                <ConsoleHeader
                    title="Mon calendrier"
                    subtitle="Vos contrats et votre fenêtre de disponibilité, mois par mois."
                />
                <WorkerCalendar events={events} availability={availability} />
            </PageShell>
        </>
    );
}

CalendarIndex.layout = {
    breadcrumbs: [{ title: 'Mon calendrier', href: index() }],
};
