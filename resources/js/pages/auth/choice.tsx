import { Head } from '@inertiajs/react';
import LoginChoiceScreen from '@/components/screens/auth/login-choice-screen';

export default function LoginChoice() {
    return (
        <>
            <Head title="Connexion" />
            <LoginChoiceScreen />
        </>
    );
}
