import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Homestays from "@/components/Homestays";
import PackageBanner from "@/components/PackageBanner";
import Services from "@/components/Services";
import PlanCTA from "@/components/PlanCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Homestays />
      <PackageBanner />
      <Services />
      <PlanCTA />
      <Footer />
    </main>
  );
}
