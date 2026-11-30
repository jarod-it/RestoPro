import { Form, Link } from '@inertiajs/react';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { formatHourlyRate } from '@/lib/format';
import { store } from '@/routes/contracts/apply';
import { index as contractsIndex } from '@/routes/contracts';

type ApplyContract = {
    id: string;
    title: string;
    restaurant_name: string;
    city: string;
    hourly_rate: number;
    contract_type: string;
    weekly_hours: number;
    starts_on: string;
    ends_on: string | null;
};

export default function ContractApplyScreen({
    contract,
}: {
    contract: ApplyContract;
}) {
    const rows = [
        { label: 'Restaurant', value: contract.restaurant_name },
        { label: 'Ville', value: contract.city },
        { label: 'Type de contrat', value: contract.contract_type },
        { label: 'Volume', value: `${contract.weekly_hours} h par semaine` },
        {
            label: 'Taux horaire',
            value: formatHourlyRate(contract.hourly_rate),
        },
    ];

    return (
        <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
            <Button variant="ghost" size="sm" asChild>
                <Link href={contractsIndex()}>
                    <ArrowLeft />
                    Retour aux contrats
                </Link>
            </Button>

            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>Confirmer votre candidature</CardTitle>
                    <CardDescription>
                        {contract.title}. Votre candidature partira en attente
                        de vérification par l entreprise.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <dl className="divide-y divide-border">
                        {rows.map((row) => (
                            <div
                                key={row.label}
                                className="flex items-center justify-between gap-4 py-3"
                            >
                                <dt className="text-sm text-muted-foreground">
                                    {row.label}
                                </dt>
                                <dd className="text-sm font-medium">
                                    {row.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <Form {...store.form(contract.id)} className="mt-8">
                        {({ processing }) => (
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                {processing ? <Spinner /> : <Send />}
                                Envoyer ma candidature
                            </Button>
                        )}
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
