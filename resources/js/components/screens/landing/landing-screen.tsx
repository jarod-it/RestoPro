import About from '@/components/screens/landing/about';
import Hero from '@/components/screens/landing/hero';
import ProductPreview from '@/components/screens/landing/product-preview';
import Services from '@/components/screens/landing/services';

export default function LandingScreen() {
    return (
        <>
            <Hero />
            <ProductPreview />
            <About />
            <Services />
        </>
    );
}
