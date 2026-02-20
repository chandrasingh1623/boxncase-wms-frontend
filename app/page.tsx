import { WmsNavbar } from "@/components/wms/wms-navbar";
import { WmsHero } from "@/components/wms/wms-hero";
import { WmsLogos } from "@/components/wms/wms-logos";
import { WmsComparison } from "@/components/wms/wms-comparison";
import { WmsHowItWorks } from "@/components/wms/wms-how-it-works";
import { WmsFeatures } from "@/components/wms/wms-features";
import { WmsTestimonials } from "@/components/wms/wms-testimonials";
import { WmsTrust } from "@/components/wms/wms-trust";
import { WmsCalculator } from "@/components/wms/wms-calculator";
import { WmsFaq } from "@/components/wms/wms-faq";
import { WmsCta } from "@/components/wms/wms-cta";
import { WmsFooter } from "@/components/wms/wms-footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <WmsNavbar />
      <WmsHero />
      <WmsLogos />
      <WmsComparison />
      <WmsHowItWorks />
      <WmsFeatures />
      <WmsTestimonials />
      <WmsTrust />
      <WmsCalculator />
      <WmsFaq />
      <WmsCta />
      <WmsFooter />
    </main>
  );
}
