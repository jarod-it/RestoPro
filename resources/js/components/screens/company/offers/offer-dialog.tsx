import { Form } from '@inertiajs/react';
import { Check } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import ImageDrop from '@/components/ui/forms/image-drop';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { store, update } from '@/routes/company/offers';
import type { CompanyOffer, ContractTypeOption } from '@/types';

export type OfferTarget =
    | { kind: 'create' }
    | { kind: 'edit'; offer: CompanyOffer };

type Props = {
    target: OfferTarget | null;
    types: ContractTypeOption[];
    onClose: () => void;
};

/**
 * Publish or change an offer without leaving the list.
 */
export default function OfferDialog({ target, types, onClose }: Props) {
    const offer = target?.kind === 'edit' ? target.offer : null;

    return (
        <Dialog
            open={target !== null}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogTitle>
                    {offer === null
                        ? 'Nouvelle offre'
                        : `Modifier ${offer.title}`}
                </DialogTitle>
                <DialogDescription>
                    Les champs marqués d un astérisque sont obligatoires.
                </DialogDescription>

                <Form
                    key={offer?.id ?? 'create'}
                    {...(offer === null ? store.form() : update.form(offer.id))}
                    options={{ preserveScroll: true }}
                    onSuccess={onClose}
                    className="mt-2 grid gap-5"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="offer-title">
                                    Intitulé du poste *
                                </Label>
                                <Input
                                    id="offer-title"
                                    name="title"
                                    required
                                    autoFocus
                                    defaultValue={offer?.title ?? ''}
                                    placeholder="Chef de partie"
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="offer-city">Ville *</Label>
                                    <Input
                                        id="offer-city"
                                        name="city"
                                        required
                                        defaultValue={offer?.city ?? ''}
                                        placeholder="Montréal"
                                    />
                                    <InputError message={errors.city} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="offer-type">
                                        Type de contrat *
                                    </Label>
                                    <Select
                                        name="contract_type"
                                        defaultValue={
                                            offer?.contract_type_value ??
                                            types[0]?.value
                                        }
                                    >
                                        <SelectTrigger
                                            id="offer-type"
                                            className="w-full"
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {types.map((type) => (
                                                <SelectItem
                                                    key={type.value}
                                                    value={type.value}
                                                >
                                                    {type.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError
                                        message={errors.contract_type}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="offer-description">
                                    Description *
                                </Label>
                                <Textarea
                                    id="offer-description"
                                    name="description"
                                    rows={4}
                                    required
                                    defaultValue={offer?.description ?? ''}
                                    placeholder="Le poste, l équipe, les horaires. 30 caractères minimum."
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="offer-rate">
                                        Taux horaire *
                                    </Label>
                                    <Input
                                        id="offer-rate"
                                        name="hourly_rate"
                                        type="number"
                                        step="0.25"
                                        min="15"
                                        required
                                        defaultValue={offer?.hourly_rate ?? ''}
                                        placeholder="22.50"
                                    />
                                    <InputError message={errors.hourly_rate} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="offer-hours">
                                        Heures par semaine *
                                    </Label>
                                    <Input
                                        id="offer-hours"
                                        name="weekly_hours"
                                        type="number"
                                        min="1"
                                        max="60"
                                        required
                                        defaultValue={offer?.weekly_hours ?? ''}
                                        placeholder="35"
                                    />
                                    <InputError message={errors.weekly_hours} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="offer-starts">
                                        Date de début *
                                    </Label>
                                    <Input
                                        id="offer-starts"
                                        name="starts_on"
                                        type="date"
                                        required
                                        defaultValue={offer?.starts_on ?? ''}
                                    />
                                    <InputError message={errors.starts_on} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="offer-ends">
                                        Date de fin
                                    </Label>
                                    <Input
                                        id="offer-ends"
                                        name="ends_on"
                                        type="date"
                                        defaultValue={offer?.ends_on ?? ''}
                                    />
                                    <InputError message={errors.ends_on} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="image">Photo de l offre</Label>
                                <ImageDrop
                                    name="image"
                                    currentUrl={offer?.image_url ?? null}
                                />
                                <InputError message={errors.image} />
                            </div>

                            <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
                                <input
                                    type="hidden"
                                    name="is_published"
                                    value="0"
                                />
                                <Checkbox
                                    id="offer-published"
                                    name="is_published"
                                    value="1"
                                    defaultChecked={offer?.is_published ?? true}
                                    className="mt-0.5"
                                />
                                <div className="grid gap-0.5">
                                    <Label
                                        htmlFor="offer-published"
                                        className="font-medium"
                                    >
                                        Publier l offre immédiatement
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Décochez pour la garder en brouillon.
                                    </p>
                                </div>
                            </div>

                            <DialogFooter className="gap-2 sm:justify-start">
                                <Button type="submit" disabled={processing}>
                                    {processing ? <Spinner /> : <Check />}
                                    {offer === null
                                        ? "Publier l'offre"
                                        : 'Enregistrer'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={onClose}
                                    disabled={processing}
                                >
                                    Annuler
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
