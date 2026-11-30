import { Head } from '@inertiajs/react';
import OfferForm from '@/components/screens/company/offers/offer-form';
import { index } from '@/routes/company/offers';
import type { ContractTypeOption, OfferFormValues } from '@/types';

type Props = {
    offer: OfferFormValues;
    types: ContractTypeOption[];
};

export default function EditOffer({ offer, types }: Props) {
    return (
        <>
            <Head title={`Modifier: ${offer.title}`} />
            <OfferForm offer={offer} types={types} />
        </>
    );
}

EditOffer.layout = {
    breadcrumbs: [
        { title: 'Mes offres', href: index() },
        { title: "Modifier l'offre", href: index() },
    ],
};
