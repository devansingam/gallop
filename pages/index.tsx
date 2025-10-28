import Hero from "../components/Hero";
import Steps from "../components/Steps";
import Features from "../components/Features";
import Industries from "../components/Industries";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";
import SeoHead from "../components/SeoHead";

export default function HomePage() {
  return (
    <>
      <SeoHead />
      <main className="bg-white">
        <Hero />
        <Steps />
        <Features />
        <Industries />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
