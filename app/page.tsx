import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
// import { TechList } from "@/components/sections/TechList";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ContactCta } from "@/components/sections/ContactCta";
import { siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  // `absolute` skips the "| Company" title template on the home page.
  title: { absolute: `${siteConfig.name}: websites, apps, SEO and AI development` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Extra top padding leaves room for the hero terminal that overlaps it. */}
      <ServicesIndex className="lg:pt-52" />
      <WhatYouGet />
      <ProcessTimeline />
      {/* <TechList /> */}
      {siteConfig.features.portfolio && <SelectedWork />}
      <ContactCta />
    </>
  );
}
