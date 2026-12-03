import { Form, Head, Link, router } from '@inertiajs/react';
import { Download, FileCheck2, Trash2, Upload } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { destroy, download, update } from '@/routes/cv';

type Props = {
    has_cv: boolean;
    original_name: string | null;
    uploaded_at: string | null;
};

export default function CvSettings({
    has_cv: hasCv,
    original_name: originalName,
    uploaded_at: uploadedAt,
}: Props) {
    return (
        <>
            <Head title="Mon CV" />

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Mon CV"
                    description="Il part automatiquement avec chaque candidature que vous envoyez."
                />

                {hasCv ? (
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
                        <div className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                <FileCheck2 className="size-5" />
                            </span>
                            <div>
                                <p className="font-medium">{originalName}</p>
                                <p className="text-sm text-muted-foreground">
                                    Déposé le {uploadedAt}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <a href={download.url()}>
                                    <Download />
                                    Télécharger
                                </a>
                            </Button>
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() =>
                                    router.delete(destroy().url, {
                                        preserveScroll: true,
                                    })
                                }
                            >
                                <Trash2 />
                                Retirer
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-lg border border-dashed border-border p-6 text-center">
                        <p className="font-medium">Aucun CV en ligne</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Sans CV, votre candidature part quand même, mais le
                            restaurant en sait beaucoup moins sur vous.
                        </p>
                    </div>
                )}

                <Form {...update.form()} className="grid gap-4">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="cv">
                                    {hasCv
                                        ? 'Remplacer le CV'
                                        : 'Déposer un CV'}
                                </Label>
                                <Input
                                    id="cv"
                                    name="cv"
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    PDF, DOC ou DOCX, 8 Mo maximum.
                                </p>
                                <InputError message={errors.cv} />
                            </div>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="justify-self-start"
                            >
                                {processing ? <Spinner /> : <Upload />}
                                Enregistrer mon CV
                            </Button>
                        </>
                    )}
                </Form>

                <p className="text-sm text-muted-foreground">
                    Votre CV n est jamais public. Seuls les restaurants auxquels
                    vous avez postulé peuvent le lire.{' '}
                    <Link
                        href="/utilisation-des-donnees"
                        className="underline underline-offset-4"
                    >
                        En savoir plus
                    </Link>
                </p>
            </div>
        </>
    );
}
