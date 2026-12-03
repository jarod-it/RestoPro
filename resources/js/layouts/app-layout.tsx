import SplashScreen from '@/components/ui/feedback/splash-screen';
import { useAuthUser } from '@/hooks/use-auth';
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import type { BreadcrumbItem } from '@/types';

export default function AppLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    const user = useAuthUser();
    const variant = user?.account_type === 'company' ? 'company' : 'worker';

    return (
        <>
            <SplashScreen
                variant={variant}
                once={`restopro.splash.${variant}`}
            />
            <AppLayoutTemplate breadcrumbs={breadcrumbs}>
                {children}
            </AppLayoutTemplate>
        </>
    );
}
