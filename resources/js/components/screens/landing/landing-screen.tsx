import About from '@/components/screens/landing/about';
import DemoConsole from '@/components/screens/landing/demo-console';
import Hero from '@/components/screens/landing/hero';
import Services from '@/components/screens/landing/services';

export default function LandingScreen() {
    return (
        <>
            <Hero />
            <DemoConsole />
            <Services />
            <About />
        </>
    );
}
