import Hero from "@/components/Hero";
import Spravato from "@/components/Spravato";
import Ketamine from "@/components/Ketamine";
import WomensHealth from "@/components/WomensHealth";
import WhyUs from "@/components/WhyUs";
import WhatToExpect from "@/components/WhatToExpect";
import QualifyForm from "@/components/QualifyForm";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";

/**
 * Sections 1 to 6 follow the brief's page structure in order.
 * FAQ and Visit are additions the client team asked to keep.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Spravato />
      <Ketamine />
      <WomensHealth />
      <WhyUs />
      <WhatToExpect />
      <QualifyForm />
      <Faq />
      <Visit />
    </>
  );
}
