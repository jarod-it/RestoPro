import { Form, Link } from '@inertiajs/react';
import { ArrowLeft, Check } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import PageShell from '@/components/ui/content/page-shell';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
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
import { index, store, update } from '@/routes/company/offers';
import type { ContractTypeOption, OfferFormValues } from '@/types';

type Props = {
    offer: OfferFormValues | null;
    types: ContractTypeOption[];
};

export default function OfferForm({ offer, types }: Props) {
    const isEditing = offer !== null;

    const action = isEditing ? update.form(offer.id) : store.form();

    return (
        <PageShell width="form">
            <Button variant="ghost" size="sm" asChild>
                <Link href={index()}>
                    <ArrowLeft />
                    Retour à mes offres
                </Link>
            </Button>

            <Form {...action} className="mt-4">
                {({ processing, errors }) => (
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {isEditing
                                    ? "Modifier l'offre"
                                    : 'Nouvelle offre'}
                            </CardTitle>
                            <CardDescription>
                                Les champs marqués d un astérisque sont
                                obligatoires. Vous pourrez tout modifier plus
                                tard.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="title">
                                    Intitulé du poste *
                                </Label>
                                <Input
                                    id="title"
                                    name="title"
                                    required
                                    autoFocus
                                    defaultValue={offer?.title ?? ''}
                                    placeholder="Chef de partie"
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="city">Ville *</Label>
                                    <Input
                                        id="city"
                                        name="city"
                                        required
                                        defaultValue={offer?.city ?? ''}
                                        placeholder="Montréal"
                                    />
                                    <InputError message={errors.city} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="contract_type">
                                        Type de contrat *
                                    </Label>
                                    <Select
                                        name="contract_type"
                                        defaultValue={
                                            offer?.contract_type ??
                                            types[0]?.value
                                        }
                                    >
                                        <SelectTrigger
                                            id="contract_type"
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
                                <Label htmlFor="description">
                                    Description *
                                </Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    required
                                    rows={6}
                                    defaultValue={offer?.description ?? ''}
                                    placeholder="Décrivez le poste, l équipe, les horaires et ce que vous attendez du candidat. 30 caractères minimum."
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="hourly_rate">
                                        Taux horaire en dollars *
                                    </Label>
                                    <Input
                                        id="hourly_rate"
                                        name="hourly_rate"
                                        type="number"
                                        step="0.25"
                                        min="15"
                                        max="200"
                                        required
                                        defaultValue={offer?.hourly_rate ?? ''}
                                        placeholder="22.50"
                                    />
                                    <InputError message={errors.hourly_rate} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="weekly_hours">
                                        Heures par semaine *
                                    </Label>
                                    <Input
                                        id="weekly_hours"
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
                                    <Label htmlFor="starts_on">
                                        Date de début *
                                    </Label>
                                    <Input
                                        id="starts_on"
                                        name="starts_on"
                                        type="date"
                                        required
                                        defaultValue={offer?.starts_on ?? ''}
                                    />
                                    <InputError message={errors.starts_on} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="ends_on">Date de fin</Label>
                                    <Input
                                        id="ends_on"
                                        name="ends_on"
                                        type="date"
                                        defaultValue={offer?.ends_on ?? ''}
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Laissez vide pour un poste permanent.
                                    </p>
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

                            <input
                                type="hidden"
                                name="is_published"
                                value="0"
                            />

                            <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
                                <Checkbox
                                    id="is_published"
                                    name="is_published"
                                    value="1"
                                    defaultChecked={offer?.is_published ?? true}
                                />
                                <div className="grid gap-1">
                                    <Label
                                        htmlFor="is_published"
                                        className="font-medium"
                                    >
                                        Publier l offre immédiatement
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Décochez pour la garder en brouillon.
                                        Elle restera invisible des travailleurs.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                                <Button type="submit" disabled={processing}>
                                    {processing ? <Spinner /> : <Check />}
                                    {isEditing
                                        ? 'Enregistrer les modifications'
                                        : "Publier l'offre"}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href={index()}>Annuler</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </Form>
        </PageShell>
    );
}
