import { Hero } from "@/components/hero";
import { TrustedBy } from "@/components/trusted";
import { FeatureGrid } from "@/components/feature-grid";
import { Pathway } from "@/components/pathway";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { CallToAction } from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <FeatureGrid />
      <Pathway />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CallToAction />
    </>
  );
}
