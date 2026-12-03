import { BenefitsBar } from '../components/BenefitsBar';
import { ClickDigitalCredits } from '../components/ClickDigitalCredits';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { MobileBottomBar } from '../components/MobileBottomBar';
import { ProductShowcase } from '../components/ProductShowcase';
import { StoreLocation } from '../components/StoreLocation';

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BenefitsBar />
        <ProductShowcase />
        <StoreLocation />
        <FinalCTA />
      </main>
      <Footer />
      <ClickDigitalCredits />
      <MobileBottomBar />
    </>
  );
}
