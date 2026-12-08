import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import VercelStoryNarrative from "@/components/home/VercelStoryNarrative";
import StatsBar from "@/components/home/StatsBar";
import HowItWorks from "@/components/home/HowItWorks";
import BentoGrid from "@/components/home/BentoGrid";
import ROICalculator from "@/components/home/ROICalculator";
import PricingPreview from "@/components/home/PricingPreview";
import FAQ from "@/components/home/FAQ";
import CtaBand from "@/components/ui/CtaBand";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE.url },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <VercelStoryNarrative />
      <StatsBar />
      <HowItWorks />
      <BentoGrid />
      <ROICalculator />
      <PricingPreview />
      <FAQ />
      <CtaBand />
    </>
  );
}