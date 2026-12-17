import Hero from "../sections/Hero";
import IntroSection from "../sections/IntroSection";
import SelectedWork from "../sections/SelectedWork";
import HowWeBuild from "../sections/HowWeBuild";
import WhyJvs from "../sections/WhyJvs";
import DesignShowcase from "../sections/DesignShowcase";
import Pricing from "../sections/Pricing";
import ProjectCta from "../sections/ProjectCta";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <SelectedWork />
      <HowWeBuild />
      <WhyJvs />
      <DesignShowcase />
      <Pricing />
      <ProjectCta />
      <Footer />
    </>
  );
}