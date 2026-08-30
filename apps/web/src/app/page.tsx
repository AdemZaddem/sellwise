import { Navbar } from "@/components/layout/navbar";
import { Demo } from "@/components/sections/demo";
import { EarlyAccess } from "@/components/sections/early-access";
import { Features } from "@/components/sections/features";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { MeshBackground } from "@/components/sections/mesh-background";

const Page = () => {
  return (
    <main className="relative overflow-hidden">
      {/* <MeshBackground /> */}

      <Navbar />
      <Hero />
      <EarlyAccess />
      <HowItWorks />
      <Features />
      <Demo />
      <FinalCta />
      <Footer />
    </main>
  );
};

export default Page;
