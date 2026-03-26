import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Gallery from '@/components/Gallery';
import CTABanner from '@/components/CTABanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <BrandStrip />
      <About />
      <Services />
      <Testimonials />
      <Pricing />
      <Gallery />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
}
