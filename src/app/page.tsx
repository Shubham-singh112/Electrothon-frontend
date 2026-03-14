import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PlatformOverview from "@/components/PlatformOverview";
import ProductModules from "@/components/ProductModules";
import Architecture from "@/components/Architecture";
import Security from "@/components/Security";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustedBy />
      <PlatformOverview />
      <ProductModules />
      <Architecture />
      <Security />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
