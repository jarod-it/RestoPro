import SiteFooter from '@/components/shell/site-footer';
import SiteHeader from '@/components/shell/site-header';
import SplashScreen from '@/components/ui/feedback/splash-screen';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            <SplashScreen variant="site" once="restopro.splash.site" />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
        </div>
    );
}
