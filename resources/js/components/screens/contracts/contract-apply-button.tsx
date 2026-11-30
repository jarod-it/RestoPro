import { Form, Link } from '@inertiajs/react';
import { Check, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useIsAuthenticated } from '@/hooks/use-auth';
import { create, store } from '@/routes/contracts/apply';

type Props = {
    contractId: string;
    hasApplied: boolean;
};

/**
 * A guest is sent to the login screen, which brings them back to this very
 * contract once signed in. A signed in worker applies in place.
 */
export default function ContractApplyButton({ contractId, hasApplied }: Props) {
    const isAuthenticated = useIsAuthenticated();

    if (hasApplied) {
        return (
            <Button variant="secondary" className="w-full" disabled>
                <Check />
                Candidature envoyée
            </Button>
        );
    }

    if (!isAuthenticated) {
        return (
            <Button variant="outline" className="w-full" asChild>
                <Link href={create(contractId)}>
                    <Send />
                    Postuler
                </Link>
            </Button>
        );
    }

    return (
        <Form {...store.form(contractId)} className="w-full">
            {({ processing }) => (
                <Button type="submit" className="w-full" disabled={processing}>
                    {processing ? <Spinner /> : <Send />}
                    Postuler
                </Button>
            )}
        </Form>
    );
}
