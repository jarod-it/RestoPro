import { Form, Head } from '@inertiajs/react';
import { Building2, HardHat } from 'lucide-react';
import AuthSplitScreen from '@/components/screens/auth/auth-split-screen';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { create as demoCreate } from '@/routes/demo';
import { store } from '@/routes/login';
import { company, worker } from '@/routes/login';
import { request } from '@/routes/password';
import type { AccountTypeValue } from '@/types';

type Props = {
    accountType: AccountTypeValue;
    accountTypeLabel: string;
    accessKey: string;
    restaurantName: string;
    status?: string;
    canResetPassword: boolean;
};

export default function Login({
    accountType,
    accountTypeLabel,
    accessKey,
    restaurantName,
    status,
    canResetPassword,
}: Props) {
    const isCompany = accountType === 'company';
    const Icon = isCompany ? Building2 : HardHat;

    return (
        <>
            <Head title={`Connexion ${accountTypeLabel.toLowerCase()}`} />

            <AuthSplitScreen
                title={`Espace ${accountTypeLabel.toLowerCase()}`}
                description={`Portail de ${restaurantName}. Entrez vos identifiants pour continuer.`}
                footer={
                    <div className="flex flex-col gap-1">
                        <p>
                            {isCompany
                                ? 'Vous cherchez un contrat ?'
                                : 'Vous recrutez pour ce restaurant ?'}{' '}
                            <TextLink
                                href={
                                    isCompany
                                        ? worker(accessKey)
                                        : company(accessKey)
                                }
                            >
                                {isCompany
                                    ? 'Connexion travailleur'
                                    : 'Connexion entreprise'}
                            </TextLink>
                        </p>
                        <p>
                            Pas encore de compte ?{' '}
                            <TextLink href={demoCreate()}>
                                Demander une démo
                            </TextLink>
                        </p>
                    </div>
                }
            >
                <div className="mb-6 flex items-center gap-3 rounded-lg border border-border bg-accent px-4 py-3">
                    <Icon className="size-5 shrink-0 text-accent-foreground" />
                    <p className="text-sm text-accent-foreground">
                        {restaurantName}
                    </p>
                </div>

                {!isCompany && <PasskeyVerify />}

                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    className="flex flex-col gap-5"
                >
                    {({ processing, errors }) => (
                        <>
                            <input
                                type="hidden"
                                name="account_type"
                                value={accountType}
                            />
                            <input
                                type="hidden"
                                name="access_key"
                                value={accessKey}
                            />

                            <div className="grid gap-2">
                                <Label htmlFor="email">Adresse e-mail</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    autoComplete="email"
                                    placeholder={
                                        isCompany
                                            ? 'contact@votre-restaurant.ca'
                                            : 'vous@exemple.ca'
                                    }
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">
                                        Mot de passe
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm"
                                        >
                                            Oublié ?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="Mot de passe"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox id="remember" name="remember" />
                                <Label htmlFor="remember">
                                    Se souvenir de moi
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Se connecter
                            </Button>
                        </>
                    )}
                </Form>

                {status && (
                    <p className="mt-4 text-center text-sm font-medium text-primary">
                        {status}
                    </p>
                )}
            </AuthSplitScreen>
        </>
    );
}
