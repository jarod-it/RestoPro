import { Form, Head, Link, router } from '@inertiajs/react';
import { Download, FileText, ShieldCheck, Trash2, Upload } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { destroy, download, edit, update } from '@/routes/cv';

type Props = {
    has_cv: boolean;
    original_name: string | null;
    uploaded_at: string | null;
};

export default function CvEdit({
    has_cv: hasCv,
    original_name: originalName,
    uploaded_at: uploadedAt,
}: Props) {
    return (
        <>
            <Head title="Mon CV" />

            <PageShell width="form">
                <ConsoleHeader
                    title="Mon CV"
                    subtitle="Il part automatiquement avec chaque candidature que vous envoyez."
                />

                <section className="overflow-hidden rounded-xl border border-border bg-card">
                    <header className="border-b border-border px-5 py-3">
                        <h2 className="text-sm font-semibold tracking-tight">
                            Document en ligne
                        </h2>
                    </header>

                    <div className="p-5">
                        {hasCv ? (
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                        <FileText className="size-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate font-medium">
                                            {originalName}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Déposé le {uploadedAt}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex shrink-0 gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        asChild
                                    >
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
                            <div className="flex items-center gap-3">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                    <FileText className="size-5" />
                                </span>
                                <div>
                                    <p className="font-medium">
                                        Aucun CV en ligne
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Votre candidature part quand même, mais
                                        le restaurant en sait beaucoup moins sur
                                        vous.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <section className="overflow-hidden rounded-xl border border-border bg-card">
                    <header className="border-b border-border px-5 py-3">
                        <h2 className="text-sm font-semibold tracking-tight">
                            {hasCv ? 'Remplacer le document' : 'Déposer un CV'}
                        </h2>
                    </header>

                    <Form {...update.form()} className="p-5">
                        {({ processing, errors }) => (
                            <div className="flex flex-col gap-4">
                                <div className="grid max-w-md gap-2">
                                    <Label htmlFor="cv">Fichier</Label>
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
                                    className="w-fit"
                                >
                                    {processing ? <Spinner /> : <Upload />}
                                    Enregistrer mon CV
                                </Button>
                            </div>
                        )}
                    </Form>
                </section>

                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                        Votre CV n est jamais public. Seuls les restaurants
                        auxquels vous avez postulé peuvent le lire.{' '}
                        <Link
                            href="/utilisation-des-donnees"
                            className="underline underline-offset-4"
                        >
                            En savoir plus
                        </Link>
                    </span>
                </p>
            </PageShell>
        </>
    );
}

CvEdit.layout = {
    breadcrumbs: [{ title: 'Mon CV', href: edit() }],
};
