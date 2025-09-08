import Hero from "./components/Hero";
import PricingSection from "./components/PricingSection";
import CustomerSuccess from "./components/CustomerSuccess";
import Testimonials from "./components/Testimonials";
import FeaturesTable from "./components/FeaturesTable";
import FAQComponent from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";

const Home = () => {
  return (
    <main className="min-h-screen bg-white py-8">
      <Hero />
      <PricingSection />
      <CustomerSuccess />
      <Testimonials />
      <FeaturesTable />
      <FAQComponent />
      <FinalCTA />
    </main>
  );
};

export default Home;
