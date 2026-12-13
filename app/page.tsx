import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { WhyUs } from "@/components/why-us";
import { JoyIn } from "@/components/joy-in";
import { Process } from "@/components/process";
import { Pricing } from "@/components/pricing";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <WhyUs />
        <JoyIn />
        <Process />
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
