import { router } from '@inertiajs/react';
import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { destroy, destroyMany } from '@/routes/company/offers';
import type { CompanyOffer } from '@/types';

export type DeleteTarget =
    | { kind: 'single'; offer: CompanyOffer }
    | { kind: 'many'; ids: string[] };

type Props = {
    target: DeleteTarget | null;
    onClose: () => void;
    onDeleted: () => void;
};

export default function DeleteOfferDialog({
    target,
    onClose,
    onDeleted,
}: Props) {
    const [processing, setProcessing] = useState(false);

    const question =
        target === null
            ? ''
            : target.kind === 'single'
              ? `Êtes-vous sûr de vouloir supprimer cette offre "${target.offer.title}" ?`
              : `Êtes-vous sûr de vouloir supprimer ces ${target.ids.length} offres ?`;

    const confirm = () => {
        if (target === null) {
            return;
        }

        setProcessing(true);

        const options = {
            preserveScroll: true,
            onFinish: () => {
                setProcessing(false);
                onDeleted();
                onClose();
            },
        };

        if (target.kind === 'single') {
            router.delete(destroy(target.offer.id).url, options);

            return;
        }

        router.delete(destroyMany().url, {
            ...options,
            data: { ids: target.ids },
        });
    };

    return (
        <Dialog
            open={target !== null}
            onOpenChange={(open) => {
                if (!open && !processing) {
                    onClose();
                }
            }}
        >
            <DialogContent className="sm:max-w-md">
                <span className="flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <TriangleAlert className="size-5" />
                </span>

                <DialogTitle className="mt-2">{question}</DialogTitle>

                <DialogDescription>
                    Cette action est définitive. Les candidatures reçues sur
                    {target?.kind === 'many'
                        ? ' ces offres'
                        : ' cette offre'}{' '}
                    seront également supprimées.
                </DialogDescription>

                <DialogFooter className="mt-4 gap-2 sm:justify-start">
                    <Button
                        variant="destructive"
                        onClick={confirm}
                        disabled={processing}
                        data-test="confirm-delete"
                    >
                        {processing && <Spinner />}
                        Oui, supprimer
                    </Button>
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={processing}
                    >
                        Non, annuler
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
